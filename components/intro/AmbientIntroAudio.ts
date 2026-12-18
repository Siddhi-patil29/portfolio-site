"use client";

export type IntroAudioState = "playing" | "muted" | "blocked" | "unsupported";

export interface IntroMediaControlsState {
  voiceState: IntroAudioState;
  musicState: IntroAudioState;
}

const VOICE_MUTE_KEY = "portfolio-intro-voice-muted";
const MUSIC_MUTE_KEY = "portfolio-intro-music-muted";
const VOICEOVER_URL = "/audio/intro-voiceover.mp3";
const VOICEOVER_TRIGGER_SEC = 0.65;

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
 * Coordinates the 12-second intro soundscape with independent Voice & optional Music controls:
 * - Natural Indian English female voiceover (/audio/intro-voiceover.mp3)
 * - Optional subtle ambient instrumental synth & metallic chime (off or muted cleanly if blocked)
 * - Respects browser autoplay restrictions and provides explicit user unlock triggers
 */
export class AmbientIntroAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private voiceAudio: HTMLAudioElement | null = null;
  private voiceTriggered = false;
  private oscillators: OscillatorNode[] = [];
  private bufferSources: AudioBufferSourceNode[] = [];
  private voiceState: IntroAudioState = "muted";
  private musicState: IntroAudioState = "muted";
  private onStateChange?: (state: IntroMediaControlsState) => void;
  private disposed = false;
  private elapsedProvider?: () => number;

  constructor(
    onStateChange?: (state: IntroMediaControlsState) => void,
    elapsedProvider?: () => number
  ) {
    this.onStateChange = onStateChange;
    this.elapsedProvider = elapsedProvider;
  }

  private emitState() {
    this.onStateChange?.({
      voiceState: this.voiceState,
      musicState: this.musicState,
    });
  }

  private getPref(key: string): boolean {
    try {
      return window.localStorage.getItem(key) === "1";
    } catch {
      return false;
    }
  }

  private setPref(key: string, muted: boolean) {
    try {
      window.localStorage.setItem(key, muted ? "1" : "0");
    } catch {
      // ignore storage errors
    }
  }

  private ensureVoiceElement() {
    if (this.voiceAudio || typeof Audio === "undefined") return;
    const audio = new Audio(VOICEOVER_URL);
    audio.preload = "auto";
    audio.volume = 0.94;
    this.voiceAudio = audio;
  }

  public async start(): Promise<void> {
    if (this.disposed || typeof window === "undefined") return;
    this.ensureVoiceElement();

    const voiceMuted = this.getPref(VOICE_MUTE_KEY);
    const musicMuted = this.getPref(MUSIC_MUTE_KEY);

    this.voiceState = voiceMuted ? "muted" : "blocked";

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) {
      this.musicState = "unsupported";
    } else if (musicMuted) {
      this.musicState = "muted";
    } else {
      this.initGraph(AudioCtx);
      if (this.ctx) {
        try {
          await this.ctx.resume();
        } catch {
          // autoplay blocked until explicit interaction
        }
        if (!this.disposed && this.ctx) {
          if (this.ctx.state === "running") {
            this.fadeInMaster(0.9);
            this.musicState = "playing";
          } else {
            this.musicState = "blocked";
          }
        }
      }
    }

    // Attempt voice playback only if user wasn't muted; browser policy returns rejection if ungestured
    if (!voiceMuted && (this.elapsedProvider?.() ?? 0) >= VOICEOVER_TRIGGER_SEC) {
      this.tryStartVoiceFromOffset(0);
    }

    this.emitState();
  }

  public syncTimeline(elapsed: number) {
    if (this.disposed) return;
    if (
      !this.voiceTriggered &&
      this.voiceState !== "muted" &&
      elapsed >= VOICEOVER_TRIGGER_SEC
    ) {
      this.voiceTriggered = true;
      this.tryStartVoiceFromOffset(Math.max(0, elapsed - VOICEOVER_TRIGGER_SEC));
    }
  }

  private tryStartVoiceFromOffset(offsetSec: number) {
    this.ensureVoiceElement();
    const audio = this.voiceAudio;
    if (!audio || this.disposed || offsetSec > 12.6) return;

    try {
      audio.muted = false;
      audio.volume = 0.94;
      if (offsetSec > 0.15 && Number.isFinite(audio.duration)) {
        audio.currentTime = Math.min(offsetSec, Math.max(0, audio.duration - 0.5));
      } else {
        audio.currentTime = 0;
      }
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (!this.disposed) {
            this.voiceState = "playing";
            this.duckMusicSoftly();
            this.emitState();
          }
        }).catch(() => {
          if (!this.disposed) {
            this.voiceState = "blocked";
            this.emitState();
          }
        });
      }
    } catch {
      this.voiceState = "blocked";
      this.emitState();
    }
  }

  public async startWithSound(): Promise<void> {
    if (this.disposed) return;
    this.setPref(VOICE_MUTE_KEY, false);
    this.ensureVoiceElement();

    const elapsedNow = this.elapsedProvider ? this.elapsedProvider() : 0;
    this.voiceTriggered = true;
    this.tryStartVoiceFromOffset(Math.max(0, elapsedNow - VOICEOVER_TRIGGER_SEC));

    if (!this.getPref(MUSIC_MUTE_KEY) && this.musicState !== "playing") {
      await this.enableMusic();
    }
  }

  public async toggleVoice(): Promise<void> {
    if (this.disposed) return;

    if (this.voiceState === "playing") {
      this.setPref(VOICE_MUTE_KEY, true);
      if (this.voiceAudio) {
        this.voiceAudio.pause();
        this.voiceAudio.muted = true;
      }
      this.voiceState = "muted";
      this.emitState();
      return;
    }

    this.setPref(VOICE_MUTE_KEY, false);
    const elapsedNow = this.elapsedProvider ? this.elapsedProvider() : 0;
    this.voiceTriggered = true;
    this.tryStartVoiceFromOffset(Math.max(0, elapsedNow - VOICEOVER_TRIGGER_SEC));
  }

  private async enableMusic(): Promise<void> {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) {
      this.musicState = "unsupported";
      this.emitState();
      return;
    }
    if (!this.ctx) {
      this.initGraph(AudioCtx);
    }
    if (this.ctx) {
      try {
        await this.ctx.resume();
        if (!this.disposed && this.ctx.state === "running") {
          this.fadeInMaster(0.7);
          this.musicState = "playing";
          this.emitState();
        }
      } catch {
        this.musicState = "blocked";
        this.emitState();
      }
    }
  }

  public async toggleMusic(): Promise<void> {
    if (this.disposed || this.musicState === "unsupported") return;

    if (this.musicState === "playing") {
      this.setPref(MUSIC_MUTE_KEY, true);
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
      }
      this.musicState = "muted";
      this.emitState();
      return;
    }

    this.setPref(MUSIC_MUTE_KEY, false);
    await this.enableMusic();
  }

  private duckMusicSoftly() {
    if (!this.ctx || !this.masterGain || this.musicState !== "playing") return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(0.032, now + 0.4);
  }

  private initGraph(AudioCtx: typeof AudioContext) {
    if (this.ctx) return;
    const ctx = new AudioCtx();
    this.ctx = ctx;

    const now = ctx.currentTime;
    const elapsedNow = this.elapsedProvider ? this.elapsedProvider() : 0;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;

    const sfxBus = ctx.createGain();
    sfxBus.gain.setValueAtTime(0.7, now);
    sfxBus.connect(masterGain);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(340, now);
    filter.frequency.linearRampToValueAtTime(1020, now + 5.0);
    filter.frequency.linearRampToValueAtTime(520, now + 11.2);
    filter.Q.setValueAtTime(0.55, now);

    const convolver = ctx.createConvolver();
    convolver.buffer = buildImpulseResponse(ctx, 2.8, 2.5);
    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.45, now);
    const dryGain = ctx.createGain();
    dryGain.gain.setValueAtTime(0.55, now);

    filter.connect(dryGain);
    dryGain.connect(masterGain);
    filter.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(masterGain);

    if (elapsedNow <= 2.2) {
      const noiseBuf = buildNoiseBuffer(ctx, 2.0);
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(220, now);
      bp.frequency.exponentialRampToValueAtTime(700, now + 1.1);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.04, now + 0.5);
      g.gain.linearRampToValueAtTime(0.0001, now + 1.5);
      src.connect(bp);
      bp.connect(g);
      g.connect(sfxBus);
      src.start(now);
      src.stop(now + 1.6);
      this.bufferSources.push(src);
    }

    const padVoices = [
      { freq: 73.42, type: "sine" as OscillatorType, gain: 0.14 },
      { freq: 146.83, type: "sine" as OscillatorType, gain: 0.1 },
      { freq: 220.0, type: "sine" as OscillatorType, gain: 0.08 },
      { freq: 293.66, type: "sine" as OscillatorType, gain: 0.05 },
    ];

    padVoices.forEach((v) => {
      const osc = ctx.createOscillator();
      const vg = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, now);
      vg.gain.setValueAtTime(0.0001, now);
      vg.gain.linearRampToValueAtTime(v.gain, now + 1.6);
      osc.connect(vg);
      vg.connect(filter);
      osc.start(now);
      osc.stop(now + 15.5);
      this.oscillators.push(osc);
    });
  }

  private fadeInMaster(durationSec = 0.9) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const targetGain = this.voiceState === "playing" ? 0.032 : 0.085;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(targetGain, now + durationSec);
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
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.15);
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
          // ignore
        }
      });
      bufs.forEach((b) => {
        try {
          b.stop();
          b.disconnect();
        } catch {
          // ignore
        }
      });
      if (ctxToClose && ctxToClose.state !== "closed") {
        ctxToClose.close().catch(() => {});
      }
    }, 200);
  }
}
