"use client";

export type IntroAudioState = "playing" | "muted" | "blocked" | "unsupported";

const MUTE_STORAGE_KEY = "portfolio-intro-muted";
const VOICEOVER_URL = "/audio/intro-voiceover.mp3";
const VOICEOVER_TRIGGER_SEC = 4.25;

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
      channelData[i] = (Math.random() * 2 - 1) * env * 0.55;
    }
  }
  return impulse;
}

function buildNoiseBuffer(ctx: AudioContext, durationSec = 3.2): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.06 * white) / 1.06;
    data[i] = last * 2.8;
  }
  return buffer;
}

/**
 * Coordinates the 10-second intro soundscape:
 * - Natural Indian English female voiceover MP3 ("Introducing Siddhi Dattatray Patil.") synced to name reveal
 * - Automatic ambient music ducking so narration remains crisp and intelligible
 * - Soft mechanical startup hum/click, gentle camera whoosh, steel chime, and D-Lydian pad
 * - Mute persistence via localStorage and graceful browser autoplay-block unlocking
 */
export class AmbientIntroAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private voiceAudio: HTMLAudioElement | null = null;
  private voiceTriggered = false;
  private oscillators: OscillatorNode[] = [];
  private bufferSources: AudioBufferSourceNode[] = [];
  private state: IntroAudioState = "muted";
  private onStateChange?: (state: IntroAudioState) => void;
  private disposed = false;
  private unlockHandler: (() => void) | null = null;
  private elapsedProvider?: () => number;

  constructor(
    onStateChange?: (state: IntroAudioState) => void,
    elapsedProvider?: () => number
  ) {
    this.onStateChange = onStateChange;
    this.elapsedProvider = elapsedProvider;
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

  private ensureVoiceElement() {
    if (this.voiceAudio || typeof Audio === "undefined") return;
    const audio = new Audio(VOICEOVER_URL);
    audio.preload = "auto";
    audio.volume = 0.92;
    this.voiceAudio = audio;
  }

  public async start(): Promise<void> {
    if (this.disposed || typeof window === "undefined") return;

    this.ensureVoiceElement();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) {
      this.setState("unsupported");
      return;
    }

    if (this.getSavedMutePreference()) {
      this.setState("muted");
      return;
    }

    this.initGraph(AudioCtx);
    if (!this.ctx) return;

    try {
      await this.ctx.resume();
    } catch {
      // Autoplay blocked until user interaction
    }

    if (this.disposed || !this.ctx) return;

    if (this.ctx.state === "running") {
      this.fadeInMaster(1.0);
      this.setState("playing");
    } else {
      this.setState("blocked");
      this.attachUnlockListeners();
    }
  }

  public syncTimeline(elapsed: number) {
    if (this.disposed || this.state !== "playing") return;

    // Trigger natural Indian English female voiceover synchronized with bold name reveal
    if (!this.voiceTriggered && elapsed >= VOICEOVER_TRIGGER_SEC) {
      this.voiceTriggered = true;
      this.duckMusicDuringVoice();
      this.playVoiceoverFromOffset(Math.max(0, elapsed - VOICEOVER_TRIGGER_SEC));
    }
  }

  private playVoiceoverFromOffset(offsetSec: number) {
    this.ensureVoiceElement();
    const audio = this.voiceAudio;
    if (!audio || this.disposed) return;

    // Skip if already past the short ~2.5s spoken line
    if (offsetSec > 2.3) return;

    try {
      audio.muted = false;
      audio.volume = 0.94;
      if (offsetSec > 0.15 && Number.isFinite(audio.duration)) {
        audio.currentTime = Math.min(offsetSec, Math.max(0, audio.duration - 0.3));
      } else {
        audio.currentTime = 0;
      }
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          // If browser blocks ungestured <audio>, surface Enable Sound pill
          if (!this.disposed) {
            this.voiceTriggered = false;
            this.setState("blocked");
            this.attachUnlockListeners();
          }
        });
      }
    } catch {
      // Ignore playback error gracefully
    }
  }

  private duckMusicDuringVoice() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    // Duck ambient instrumental softly underneath crisp voiceover, then lift gently
    this.masterGain.gain.linearRampToValueAtTime(0.055, now + 0.35);
    this.masterGain.gain.linearRampToValueAtTime(0.055, now + 2.75);
    this.masterGain.gain.linearRampToValueAtTime(0.11, now + 3.6);
  }

  private scheduleMechanicalStartup(ctx: AudioContext, dest: AudioNode, offsetSec: number) {
    if (offsetSec > 1.8) return;
    const now = ctx.currentTime;

    const servo = ctx.createOscillator();
    const servoGain = ctx.createGain();
    servo.type = "triangle";
    servo.frequency.setValueAtTime(55, now);
    servo.frequency.exponentialRampToValueAtTime(98, now + Math.max(0.25, 1.3 - offsetSec));

    servoGain.gain.setValueAtTime(0.0001, now);
    servoGain.gain.linearRampToValueAtTime(0.1, now + 0.35);
    servoGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.5, 1.8 - offsetSec));

    servo.connect(servoGain);
    servoGain.connect(dest);
    servo.start(now);
    servo.stop(now + 2.0);
    this.oscillators.push(servo);

    const clickAt = now + Math.max(0.05, 0.7 - offsetSec);
    const latch = ctx.createOscillator();
    const latchGain = ctx.createGain();
    latch.type = "sine";
    latch.frequency.setValueAtTime(420, clickAt);
    latch.frequency.exponentialRampToValueAtTime(160, clickAt + 0.08);

    latchGain.gain.setValueAtTime(0.0001, clickAt);
    latchGain.gain.linearRampToValueAtTime(0.075, clickAt + 0.01);
    latchGain.gain.exponentialRampToValueAtTime(0.0001, clickAt + 0.14);

    latch.connect(latchGain);
    latchGain.connect(dest);
    latch.start(clickAt);
    latch.stop(clickAt + 0.18);
    this.oscillators.push(latch);
  }

  private scheduleWhoosh(
    ctx: AudioContext,
    dest: AudioNode,
    noiseBuffer: AudioBuffer,
    triggerAtElapsed: number,
    currentElapsed: number,
    peakFreq: number
  ) {
    const delay = triggerAtElapsed - currentElapsed;
    if (delay < -0.5) return;

    const now = ctx.currentTime + Math.max(0, delay);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.setValueAtTime(1.4, now);
    bp.frequency.setValueAtTime(220, now);
    bp.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.65);
    bp.frequency.exponentialRampToValueAtTime(280, now + 1.4);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.55);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

    src.connect(bp);
    bp.connect(g);
    g.connect(dest);
    src.start(now);
    src.stop(now + 1.55);
    this.bufferSources.push(src);
  }

  private scheduleMetallicChime(
    ctx: AudioContext,
    dest: AudioNode,
    triggerAtElapsed: number,
    currentElapsed: number
  ) {
    const delay = triggerAtElapsed - currentElapsed;
    if (delay < -0.4) return;

    const startAt = ctx.currentTime + Math.max(0, delay);
    const partials = [
      { freq: 587.33, gain: 0.065, decay: 2.0 },
      { freq: 880.0, gain: 0.04, decay: 1.7 },
      { freq: 1479.98, gain: 0.02, decay: 1.3 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(p.freq, startAt);

      g.gain.setValueAtTime(0.0001, startAt);
      g.gain.linearRampToValueAtTime(p.gain, startAt + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, startAt + p.decay);

      osc.connect(g);
      g.connect(dest);
      osc.start(startAt);
      osc.stop(startAt + p.decay + 0.1);
      this.oscillators.push(osc);
    });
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
    filter.frequency.linearRampToValueAtTime(360, ctx.currentTime + 9.8);
    filter.Q.setValueAtTime(0.7, ctx.currentTime);

    const dryGain = ctx.createGain();
    dryGain.gain.value = 0.66;

    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.34;

    const convolver = ctx.createConvolver();
    convolver.buffer = buildImpulseResponse(ctx, 2.8, 2.3);

    filter.connect(dryGain);
    dryGain.connect(masterGain);

    filter.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(masterGain);

    const sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.85;
    sfxBus.connect(dryGain);
    sfxBus.connect(convolver);

    const elapsedNow = this.elapsedProvider ? this.elapsedProvider() : 0;
    const now = ctx.currentTime;

    this.scheduleMechanicalStartup(ctx, sfxBus, elapsedNow);

    const noiseBuf = buildNoiseBuffer(ctx, 2.2);
    this.scheduleWhoosh(ctx, sfxBus, noiseBuf, 2.1, elapsedNow, 720);
    this.scheduleWhoosh(ctx, sfxBus, noiseBuf, 4.1, elapsedNow, 920);

    // Subtle steel chime right before voiceover speaks Siddhi's name
    this.scheduleMetallicChime(ctx, sfxBus, 4.18, elapsedNow);

    const padVoices: {
      freq: number;
      type: OscillatorType;
      detune: number;
      gain: number;
      startOffset: number;
      fadeOutAt?: number;
    }[] = [
      { freq: 73.42, type: "sine", detune: 0, gain: 0.2, startOffset: 0 },
      { freq: 146.83, type: "triangle", detune: -4, gain: 0.12, startOffset: 0.1 },
      { freq: 146.83, type: "sine", detune: 5, gain: 0.14, startOffset: 0.1 },
      { freq: 220.0, type: "sine", detune: -3, gain: 0.11, startOffset: 0.35 },
      { freq: 329.63, type: "sine", detune: 4, gain: 0.065, startOffset: 1.0, fadeOutAt: 5.2 },
      { freq: 369.99, type: "sine", detune: -2, gain: 0.06, startOffset: 1.7, fadeOutAt: 5.8 },
      { freq: 123.47, type: "sine", detune: 2, gain: 0.12, startOffset: 4.1 },
      { freq: 185.0, type: "sine", detune: -4, gain: 0.09, startOffset: 4.4 },
      { freq: 277.18, type: "sine", detune: 3, gain: 0.055, startOffset: 4.8 },
      { freq: 440.0, type: "sine", detune: -3, gain: 0.035, startOffset: 5.3 },
    ];

    padVoices.forEach((v) => {
      const osc = ctx.createOscillator();
      const voiceGain = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, now);
      osc.detune.setValueAtTime(v.detune, now);

      const relStart = Math.max(0, v.startOffset - elapsedNow);
      const startAt = now + relStart;
      voiceGain.gain.setValueAtTime(0.0001, now);
      voiceGain.gain.setValueAtTime(0.0001, startAt);
      voiceGain.gain.linearRampToValueAtTime(v.gain, startAt + 1.3);

      if (v.fadeOutAt !== undefined) {
        const relFade = Math.max(relStart + 0.4, v.fadeOutAt - elapsedNow);
        voiceGain.gain.linearRampToValueAtTime(0.0001, now + relFade + 1.0);
      }

      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start(now);
      osc.stop(now + 11.2);
      this.oscillators.push(osc);
    });
  }

  private fadeInMaster(durationSec = 1.0) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(0.125, now + durationSec);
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
          this.fadeInMaster(0.8);
          this.setState("playing");
          this.detachUnlockListeners();

          const elapsedNow = this.elapsedProvider ? this.elapsedProvider() : 0;
          if (elapsedNow >= VOICEOVER_TRIGGER_SEC && !this.voiceTriggered) {
            this.voiceTriggered = true;
            this.duckMusicDuringVoice();
            this.playVoiceoverFromOffset(elapsedNow - VOICEOVER_TRIGGER_SEC);
          }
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
    if (this.disposed || this.state === "unsupported") return;

    if (this.state === "playing") {
      this.saveMutePreference(true);
      this.detachUnlockListeners();
      if (this.voiceAudio) {
        this.voiceAudio.muted = true;
      }
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.3);
      }
      this.setState("muted");
      return;
    }

    this.saveMutePreference(false);
    this.detachUnlockListeners();
    this.ensureVoiceElement();
    if (this.voiceAudio) {
      this.voiceAudio.muted = false;
    }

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
          this.fadeInMaster(0.75);
          this.setState("playing");

          const elapsedNow = this.elapsedProvider ? this.elapsedProvider() : 0;
          if (elapsedNow >= VOICEOVER_TRIGGER_SEC && !this.voiceTriggered) {
            this.voiceTriggered = true;
            this.duckMusicDuringVoice();
            this.playVoiceoverFromOffset(elapsedNow - VOICEOVER_TRIGGER_SEC);
          }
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

    if (this.voiceAudio) {
      try {
        this.voiceAudio.pause();
        this.voiceAudio.src = "";
      } catch {
        // ignore
      }
      this.voiceAudio = null;
    }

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
    const bufs = this.bufferSources;
    this.ctx = null;
    this.masterGain = null;
    this.oscillators = [];
    this.bufferSources = [];

    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // already stopped
        }
      });
      bufs.forEach((b) => {
        try {
          b.stop();
          b.disconnect();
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
