"use client";

export type IntroAudioState = "playing" | "muted" | "blocked" | "unsupported";

const MUTE_STORAGE_KEY = "portfolio-intro-muted";

function buildImpulseResponse(
  ctx: AudioContext,
  durationSec = 2.6,
  decay = 2.4
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      // Softly filtered random noise creates a silky architectural reverb tail
      channelData[i] = (Math.random() * 2 - 1) * env * 0.55;
    }
  }
  return impulse;
}

/**
 * Royalty-free procedural Web Audio ambient synthesizer for the 10-second intro.
 * Produces a low-volume, calm cinematic harmonic pad with smooth fade-in/out
 * and graceful handling of browser autoplay restrictions.
 */
export class AmbientIntroAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private state: IntroAudioState = "muted";
  private onStateChange?: (state: IntroAudioState) => void;
  private disposed = false;
  private unlockHandler: (() => void) | null = null;

  constructor(onStateChange?: (state: IntroAudioState) => void) {
    this.onStateChange = onStateChange;
  }

  public getState(): IntroAudioState {
    return this.state;
  }

  private setState(next: IntroAudioState) {
    this.state = next;
    this.onStateChange?.(next);
  }

  private getSavedMutePreference(): boolean {
    try {
      return window.localStorage.getItem(MUTE_STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  }

  private saveMutePreference(muted: boolean) {
    try {
      window.localStorage.setItem(MUTE_STORAGE_KEY, muted ? "1" : "0");
    } catch {
      // ignore storage failure
    }
  }

  public async start(): Promise<void> {
    if (this.disposed || typeof window === "undefined") return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) {
      this.setState("unsupported");
      return;
    }

    const userMuted = this.getSavedMutePreference();
    if (userMuted) {
      this.setState("muted");
      return;
    }

    this.initGraph(AudioCtx);
    if (!this.ctx) return;

    try {
      await this.ctx.resume();
    } catch {
      // Autoplay blocked until interaction
    }

    if (this.disposed || !this.ctx) return;

    if (this.ctx.state === "running") {
      this.fadeInMaster(1.35);
      this.setState("playing");
    } else {
      this.setState("blocked");
      this.attachUnlockListeners();
    }
  }

  private initGraph(AudioCtx: typeof AudioContext) {
    if (this.ctx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, ctx.currentTime);
    filter.frequency.linearRampToValueAtTime(1120, ctx.currentTime + 6.5);
    filter.frequency.linearRampToValueAtTime(380, ctx.currentTime + 9.8);
    filter.Q.setValueAtTime(0.7, ctx.currentTime);
    this.filterNode = filter;

    const dryGain = ctx.createGain();
    dryGain.gain.value = 0.68;

    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.32;

    const convolver = ctx.createConvolver();
    convolver.buffer = buildImpulseResponse(ctx, 2.8, 2.3);

    filter.connect(dryGain);
    dryGain.connect(masterGain);

    filter.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(masterGain);

    const now = ctx.currentTime;

    // Sustained warm D-Lydian harmonic foundation (0-10s)
    const padVoices: {
      freq: number;
      type: OscillatorType;
      detune: number;
      gain: number;
      startOffset: number;
      fadeOutAt?: number;
    }[] = [
      // Warm sub root (D2)
      { freq: 73.42, type: "sine", detune: 0, gain: 0.24, startOffset: 0 },
      // Core fifth & ninth voices (D3, A3, E4, F#4)
      { freq: 146.83, type: "triangle", detune: -4, gain: 0.14, startOffset: 0.1 },
      { freq: 146.83, type: "sine", detune: 5, gain: 0.16, startOffset: 0.1 },
      { freq: 220.0, type: "sine", detune: -3, gain: 0.13, startOffset: 0.4 },
      { freq: 329.63, type: "sine", detune: 4, gain: 0.08, startOffset: 1.1, fadeOutAt: 5.2 },
      { freq: 369.99, type: "sine", detune: -2, gain: 0.075, startOffset: 1.8, fadeOutAt: 5.8 },
      // Second movement lift around 4.2s (Bm9 -> Gmaj7 shimmer: B2, F#3, C#4, A4)
      { freq: 123.47, type: "sine", detune: 2, gain: 0.14, startOffset: 4.1 },
      { freq: 185.0, type: "sine", detune: -4, gain: 0.11, startOffset: 4.4 },
      { freq: 277.18, type: "sine", detune: 3, gain: 0.07, startOffset: 4.8 },
      { freq: 440.0, type: "sine", detune: -3, gain: 0.045, startOffset: 5.4 },
    ];

    padVoices.forEach((v) => {
      const osc = ctx.createOscillator();
      const voiceGain = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, now);
      osc.detune.setValueAtTime(v.detune, now);

      const startAt = now + v.startOffset;
      voiceGain.gain.setValueAtTime(0.0001, now);
      voiceGain.gain.setValueAtTime(0.0001, startAt);
      voiceGain.gain.linearRampToValueAtTime(v.gain, startAt + 1.4);

      if (v.fadeOutAt !== undefined) {
        voiceGain.gain.linearRampToValueAtTime(0.0001, now + v.fadeOutAt + 1.1);
      }

      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start(now);
      osc.stop(now + 11.2);
      this.oscillators.push(osc);
    });
  }

  private fadeInMaster(durationSec = 1.2) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(0.12, now + durationSec);
  }

  private attachUnlockListeners() {
    if (this.unlockHandler) return;

    const unlock = async () => {
      if (this.disposed || this.state !== "blocked" || !this.ctx) {
        this.detachUnlockListeners();
        return;
      }
      try {
        await this.ctx.resume();
        if (!this.disposed && this.ctx.state === "running") {
          this.fadeInMaster(0.9);
          this.setState("playing");
          this.detachUnlockListeners();
        }
      } catch {
        // remain blocked if still rejected
      }
    };

    this.unlockHandler = unlock;
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
  }

  private detachUnlockListeners() {
    if (!this.unlockHandler || typeof window === "undefined") return;
    window.removeEventListener("pointerdown", this.unlockHandler);
    window.removeEventListener("keydown", this.unlockHandler);
    window.removeEventListener("touchstart", this.unlockHandler);
    this.unlockHandler = null;
  }

  public async toggleMute(): Promise<void> {
    if (this.disposed) return;

    if (this.state === "unsupported") return;

    if (this.state === "playing") {
      this.saveMutePreference(true);
      this.detachUnlockListeners();
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.3);
      }
      this.setState("muted");
      return;
    }

    // Either currently muted or blocked: user clicked sound button -> enable & unmute
    this.saveMutePreference(false);
    this.detachUnlockListeners();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) {
      this.setState("unsupported");
      return;
    }

    if (!this.ctx) {
      this.initGraph(AudioCtx);
    }

    if (this.ctx) {
      try {
        await this.ctx.resume();
        if (!this.disposed && this.ctx.state === "running") {
          this.fadeInMaster(0.8);
          this.setState("playing");
        }
      } catch {
        this.setState("blocked");
      }
    }
  }

  public fadeOut(durationSec = 1.2) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + durationSec);
  }

  public dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.detachUnlockListeners();

    if (this.ctx && this.masterGain) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.18);
      } catch {
        // ignore
      }
    }

    const ctxToClose = this.ctx;
    const oscs = this.oscillators;
    this.ctx = null;
    this.masterGain = null;
    this.filterNode = null;
    this.oscillators = [];

    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // already stopped
        }
      });
      if (ctxToClose && ctxToClose.state !== "closed") {
        ctxToClose.close().catch(() => {});
      }
    }, 220);
  }
}
