"use client";

export interface LipSyncFrame {
  jawOpen: number; // 0 .. 1 vertical aperture
  mouthRound: number; // 0 .. 1 OO / rounded consonant narrowing
  mouthWide: number; // 0 .. 1 EE / AA smile spread
}

export interface DecodedEnvelope {
  fps: number;
  durationSec: number;
  frames: LipSyncFrame[];
}

const envelopeCache = new Map<string, Promise<DecodedEnvelope | null>>();

/**
 * Decodes an MP3 narration file into a 60fps mouth-aperture & vowel envelope
 * directly in Web Audio so Three.js morph-target lip-sync runs smoothly at 60fps
 * without external API latency or autoplay lock issues.
 */
export function loadSpeechEnvelope(url: string): Promise<DecodedEnvelope | null> {
  const existing = envelopeCache.get(url);
  if (existing) return existing;

  const job = (async (): Promise<DecodedEnvelope | null> => {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    let ctx: AudioContext | null = null;
    try {
      const resp = await fetch(url);
      if (!resp.ok) return null;
      const arr = await resp.arrayBuffer();
      ctx = new AudioCtx();
      const buffer = await ctx.decodeAudioData(arr);
      const channel = buffer.getChannelData(0);
      const sampleRate = buffer.sampleRate;
      const fps = 60;
      const hop = Math.max(1, Math.floor(sampleRate / fps));
      const frameCount = Math.ceil(channel.length / hop);

      const rawEnergy: number[] = [];
      const rawZcr: number[] = [];

      for (let f = 0; f < frameCount; f++) {
        const start = f * hop;
        const end = Math.min(channel.length, start + hop * 2);
        let sumSq = 0;
        let zeroCrossings = 0;
        let prev = channel[start] || 0;
        for (let i = start; i < end; i++) {
          const s = channel[i];
          sumSq += s * s;
          if ((s >= 0 && prev < 0) || (s < 0 && prev >= 0)) {
            zeroCrossings++;
          }
          prev = s;
        }
        const n = Math.max(1, end - start);
        const rms = Math.sqrt(sumSq / n);
        const zcr = zeroCrossings / n;
        rawEnergy.push(rms);
        rawZcr.push(zcr);
      }

      const maxRms = Math.max(0.06, ...rawEnergy);
      const frames: LipSyncFrame[] = [];
      let prevJaw = 0;
      let prevRound = 0;
      let prevWide = 0;

      for (let i = 0; i < frameCount; i++) {
        // Normalize & compress energy slightly so quiet consonants still articulate
        const norm = Math.min(1, rawEnergy[i] / (maxRms * 0.72));
        const gate = norm < 0.08 ? 0 : Math.pow(norm, 0.78);
        const zcrNorm = Math.min(1, rawZcr[i] / 0.25);

        // Smooth attack fast, gentle release
        const alphaJaw = gate > prevJaw ? 0.55 : 0.34;
        const jawOpen = prevJaw + (gate - prevJaw) * alphaJaw;

        const targetRound = gate * (1 - zcrNorm) * 0.75;
        const targetWide = gate * zcrNorm * 0.72;
        const mouthRound = prevRound + (targetRound - prevRound) * 0.35;
        const mouthWide = prevWide + (targetWide - prevWide) * 0.35;

        prevJaw = jawOpen;
        prevRound = mouthRound;
        prevWide = mouthWide;

        frames.push({ jawOpen, mouthRound, mouthWide });
      }

      return {
        fps,
        durationSec: buffer.duration,
        frames,
      };
    } catch {
      return null;
    } finally {
      if (ctx) {
        ctx.close().catch(() => {});
      }
    }
  })();

  envelopeCache.set(url, job);
  return job;
}

export function sampleSpeechEnvelope(
  envelope: DecodedEnvelope | null,
  timeSec: number
): LipSyncFrame {
  if (!envelope || timeSec < 0 || timeSec >= envelope.durationSec) {
    return { jawOpen: 0, mouthRound: 0, mouthWide: 0 };
  }
  const idx = Math.min(
    envelope.frames.length - 1,
    Math.max(0, Math.floor(timeSec * envelope.fps))
  );
  return envelope.frames[idx] || { jawOpen: 0, mouthRound: 0, mouthWide: 0 };
}
