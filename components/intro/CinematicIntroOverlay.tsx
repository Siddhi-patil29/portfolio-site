"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Music, RotateCcw, Volume2, VolumeX } from "lucide-react";
import gsap from "gsap";
import { portfolio } from "@/data/portfolio";
import IntroStage3D from "./IntroStage3D";
import {
  AmbientIntroAudioController,
  type IntroMediaControlsState,
} from "./AmbientIntroAudio";

const INTRO_SESSION_KEY = "portfolio-intro-played";
const TOTAL_DURATION_SEC = 14.5;

function subscribeNothing() {
  return () => {};
}

function shouldPlayIntroOnClient(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1") {
      return false;
    }
    if (window.localStorage.getItem("portfolio-motion") === "off") {
      return false;
    }
  } catch {
    // ignore storage errors
  }
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  return true;
}

function WebGLUnavailableStage() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-b from-[#10151e] via-[#151d2b] to-[#0d121a]"
    />
  );
}

export default function CinematicIntroOverlay() {
  const mounted = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mediaState, setMediaState] = useState<IntroMediaControlsState>({
    voiceState: "muted",
    musicState: "muted",
  });

  const elapsedRef = useRef(0);
  const audioRef = useRef<AmbientIntroAudioController | null>(null);
  const audioFadedRef = useRef(false);

  const whiteCurtainRef = useRef<HTMLDivElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const identityGroupRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLParagraphElement | null>(null);
  const roleRef = useRef<HTMLParagraphElement | null>(null);

  const triggerReplay = useCallback(() => {
    audioRef.current?.dispose();
    audioRef.current = null;
    elapsedRef.current = 0;
    audioFadedRef.current = false;
    setDismissed(false);
    setReplayNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    window.addEventListener("portfolio-replay-intro", triggerReplay);
    return () =>
      window.removeEventListener("portfolio-replay-intro", triggerReplay);
  }, [triggerReplay]);

  const initialEligibility = mounted
    ? replayNonce > 0 || shouldPlayIntroOnClient()
    : false;
  const active = mounted && initialEligibility && !dismissed;

  const completeIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
      document.documentElement.removeAttribute("data-intro-pending");
    } catch {
      // ignore storage errors
    }
    audioRef.current?.dispose();
    audioRef.current = null;
    setDismissed(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!initialEligibility) {
      document.documentElement.removeAttribute("data-intro-pending");
      return;
    }

    const updateViewport = () => setIsMobile(window.innerWidth < 768);
    updateViewport();
    window.addEventListener("resize", updateViewport);

    if (whiteCurtainRef.current) {
      whiteCurtainRef.current.style.opacity = "0";
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        completeIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const audioController = new AmbientIntroAudioController(
      (next) => setMediaState(next),
      () => elapsedRef.current
    );
    audioRef.current = audioController;
    audioController.start();

    const textTl = gsap.timeline({ paused: true });
    if (
      identityGroupRef.current &&
      nameRef.current &&
      dividerRef.current &&
      titleRef.current &&
      roleRef.current
    ) {
      gsap.set(identityGroupRef.current, { opacity: 0 });
      gsap.set(nameRef.current, {
        opacity: 0,
        y: 28,
        scale: 0.95,
      });
      gsap.set(dividerRef.current, { opacity: 0, scaleX: 0 });
      gsap.set(titleRef.current, { opacity: 0, y: 14 });
      gsap.set(roleRef.current, { opacity: 0, y: 12 });

      if (portraitWrapRef.current) {
        gsap.set(portraitWrapRef.current, { opacity: 0, y: 18, scale: 0.97 });
      }

      textTl
        .to(
          identityGroupRef.current,
          { opacity: 1, duration: 0.35, ease: "power2.out" },
          1.2
        )
        .to(
          nameRef.current,
          { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: "power3.out" },
          1.25
        )
        .to(
          dividerRef.current,
          { opacity: 1, scaleX: 1, duration: 0.65, ease: "power2.out" },
          1.8
        )
        .to(
          titleRef.current,
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          2.0
        )
        .to(
          roleRef.current,
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          2.25
        );

      if (portraitWrapRef.current) {
        textTl.to(
          portraitWrapRef.current,
          { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power2.out" },
          1.45
        );
      }

      textTl.to(
        identityGroupRef.current,
        { opacity: 0, y: -10, duration: 0.9, ease: "power2.inOut" },
        12.7
      );

      if (portraitWrapRef.current) {
        textTl.to(
          portraitWrapRef.current,
          { opacity: 0, duration: 0.9, ease: "power2.inOut" },
          12.7
        );
      }
    }

    const startTime = performance.now();
    let rafId = 0;

    const advanceAt = (now: number) => {
      const elapsed = Math.min(TOTAL_DURATION_SEC, (now - startTime) / 1000);
      elapsedRef.current = elapsed;

      textTl.time(elapsed, false);
      audioController.syncTimeline(elapsed);

      if (elapsed >= 13.0 && !audioFadedRef.current) {
        audioFadedRef.current = true;
        audioController.fadeOut(1.3);
      }

      if (whiteCurtainRef.current) {
        const fade = elapsed >= 13.1 ? Math.min(1, (elapsed - 13.1) / 1.35) : 0;
        whiteCurtainRef.current.style.opacity = String(fade);
      }

      if (elapsed >= TOTAL_DURATION_SEC) {
        completeIntro();
        return false;
      }
      return true;
    };

    const tick = (now: number) => {
      if (advanceAt(now)) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    const intervalId = window.setInterval(() => {
      advanceAt(performance.now());
    }, 80);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(intervalId);
      window.removeEventListener("resize", updateViewport);
      window.removeEventListener("keydown", onKeyDown);
      textTl.kill();
      audioController.dispose();
      audioRef.current = null;
    };
  }, [mounted, initialEligibility, replayNonce, completeIntro]);

  if (!active) {
    return null;
  }

  const audioBlocked =
    mediaState.voiceState === "blocked" || mediaState.musicState === "blocked";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio cinematic 3D introduction"
      className="fixed inset-0 z-50 bg-[#10151e] text-white overflow-hidden select-none"
    >
      {/* Continuous 3D Mechanical Gear Assembly Background */}
      <div className="absolute inset-0">
        <IntroStage3D
          elapsedRef={elapsedRef}
          isMobile={isMobile}
          fallback={<WebGLUnavailableStage />}
        />
      </div>

      {/* Directional readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0f17]/84 via-[#0b0f17]/40 to-transparent md:w-3/4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0b0f17]/85 via-[#0b0f17]/30 to-transparent"
      />

      {/* Upright Balanced Composition: Left Identity + Right Upright Stationary Avatar + Controls */}
      <div className="relative z-10 h-full w-full pointer-events-none flex flex-col justify-between px-6 py-7 sm:px-12 lg:px-20 sm:py-9">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-8 min-h-0">
          {/* Left Identity */}
          <div
            ref={identityGroupRef}
            className="md:col-span-7 text-center md:text-left space-y-3 opacity-0 order-2 md:order-1 pb-2 md:pb-0"
          >
            <h2
              ref={nameRef}
              className="text-3xl sm:text-5xl lg:text-[4.15rem] font-extrabold uppercase tracking-[0.04em] leading-[1.03] bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent"
              style={{
                filter: "drop-shadow(0 12px 26px rgba(0, 0, 0, 0.78))",
              }}
            >
              {portfolio.profile.name}
            </h2>

            <div
              ref={dividerRef}
              className="w-28 h-px mx-auto md:mx-0 bg-gradient-to-r from-sky-300/80 via-slate-200/70 to-transparent origin-center md:origin-left"
            />

            <p
              ref={titleRef}
              className="text-base sm:text-xl font-medium tracking-wide text-slate-100"
            >
              {portfolio.profile.title}
            </p>

            <p
              ref={roleRef}
              className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-sky-300"
            >
              {portfolio.profile.leadershipRole}
            </p>
          </div>

          {/* Right Upright Front-Facing Transparent Avatar Cutout (Zero Tilt, Zero Wobble, object-contain) */}
          <div
            ref={portraitWrapRef}
            className="md:col-span-5 flex items-center justify-center md:justify-end h-[230px] sm:h-[310px] md:h-[430px] lg:h-[490px] opacity-0 order-1 md:order-2"
          >
            <img
              src="/intro-avatar-cutout.png"
              alt="Siddhi Dattatray Patil — 3D Illustrated Portrait"
              className="h-full w-auto max-w-full object-contain object-center"
              style={{
                filter: "drop-shadow(0 24px 40px rgba(2, 6, 23, 0.65))",
              }}
            />
          </div>
        </div>

        {/* Bottom Controls: Start with Sound / Voice / Music / Replay / Skip Intro */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 pointer-events-auto">
          <div className="flex flex-wrap items-center gap-2">
            {audioBlocked && (
              <button
                type="button"
                onClick={() => audioRef.current?.startWithSound()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-[11px] font-semibold uppercase tracking-wider shadow-lg transition cursor-pointer"
              >
                <Volume2 size={13} />
                <span>Start with Sound</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => audioRef.current?.toggleVoice()}
              aria-pressed={mediaState.voiceState === "playing"}
              aria-label="Toggle voice introduction"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-[11px] font-mono uppercase tracking-wider text-slate-100 backdrop-blur-md transition cursor-pointer"
            >
              {mediaState.voiceState === "playing" ? (
                <>
                  <Volume2 size={13} className="text-sky-300" />
                  <span>Voice On</span>
                </>
              ) : (
                <>
                  <VolumeX size={13} className="text-slate-300" />
                  <span>Voice Off</span>
                </>
              )}
            </button>

            {mediaState.musicState !== "unsupported" && (
              <button
                type="button"
                onClick={() => audioRef.current?.toggleMusic()}
                aria-pressed={mediaState.musicState === "playing"}
                aria-label="Toggle subtle background music"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-[11px] font-mono uppercase tracking-wider text-slate-100 backdrop-blur-md transition cursor-pointer"
              >
                <Music
                  size={13}
                  className={
                    mediaState.musicState === "playing"
                      ? "text-sky-300"
                      : "text-slate-400"
                  }
                />
                <span>
                  {mediaState.musicState === "playing" ? "Music On" : "Music Off"}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={triggerReplay}
              aria-label="Replay opening introduction"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-[11px] font-mono uppercase tracking-wider text-slate-100 backdrop-blur-md transition cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Replay</span>
            </button>
          </div>

          <button
            type="button"
            onClick={completeIntro}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.1] hover:bg-white/[0.2] border border-white/20 text-[11px] font-mono uppercase tracking-wider text-slate-100 backdrop-blur-md transition cursor-pointer"
          >
            <span>Skip Intro</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Seamless Dissolve Curtain to Pure White Portfolio */}
      <div
        ref={whiteCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white opacity-0 z-20"
      />
    </div>
  );
}
