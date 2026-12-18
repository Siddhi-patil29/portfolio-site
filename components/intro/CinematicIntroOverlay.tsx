"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Music, Volume2, VolumeX } from "lucide-react";
import gsap from "gsap";
import { portfolio } from "@/data/portfolio";
import IntroStage3D from "./IntroStage3D";
import {
  AmbientIntroAudioController,
  type IntroMediaControlsState,
} from "./AmbientIntroAudio";

const INTRO_SESSION_KEY = "portfolio-intro-played";
const TOTAL_DURATION_SEC = 12.0;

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
  const identityGroupRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLParagraphElement | null>(null);
  const roleRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const onReplay = () => {
      elapsedRef.current = 0;
      audioFadedRef.current = false;
      setDismissed(false);
      setReplayNonce((n) => n + 1);
    };
    window.addEventListener("portfolio-replay-intro", onReplay);
    return () => window.removeEventListener("portfolio-replay-intro", onReplay);
  }, []);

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
        y: 36,
        scale: 0.92,
        rotateX: 20,
      });
      gsap.set(dividerRef.current, { opacity: 0, scaleX: 0 });
      gsap.set(titleRef.current, { opacity: 0, y: 18 });
      gsap.set(roleRef.current, { opacity: 0, y: 14 });

      textTl
        .to(
          identityGroupRef.current,
          { opacity: 1, duration: 0.35, ease: "power2.out" },
          2.1
        )
        .to(
          nameRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 1.25,
            ease: "power3.out",
          },
          2.2
        )
        .to(
          dividerRef.current,
          { opacity: 1, scaleX: 1, duration: 0.75, ease: "power2.out" },
          2.9
        )
        .to(
          titleRef.current,
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          3.15
        )
        .to(
          roleRef.current,
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          3.5
        )
        .to(
          identityGroupRef.current,
          {
            opacity: 0,
            y: -14,
            scale: 1.02,
            duration: 1.0,
            ease: "power2.inOut",
          },
          10.1
        );
    }

    const startTime = performance.now();
    let rafId = 0;

    const advanceAt = (now: number) => {
      const elapsed = Math.min(TOTAL_DURATION_SEC, (now - startTime) / 1000);
      elapsedRef.current = elapsed;

      textTl.time(elapsed, false);
      audioController.syncTimeline(elapsed);

      if (elapsed >= 10.3 && !audioFadedRef.current) {
        audioFadedRef.current = true;
        audioController.fadeOut(1.55);
      }

      if (whiteCurtainRef.current) {
        const fade = elapsed >= 10.5 ? Math.min(1, (elapsed - 10.5) / 1.4) : 0;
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
      {/* Continuous 3D Mechanical Assembly + Dimensional Portrait */}
      <div className="absolute inset-0">
        <IntroStage3D
          elapsedRef={elapsedRef}
          isMobile={isMobile}
          fallback={<WebGLUnavailableStage />}
        />
      </div>

      {/* Subtle directional readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0f17]/82 via-[#0b0f17]/38 to-transparent md:w-3/4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0b0f17]/80 via-[#0b0f17]/25 to-transparent"
      />

      {/* Single Identity Lockup */}
      <div className="relative z-10 h-full w-full pointer-events-none flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-20 sm:py-10">
        <div className="flex-1 flex items-end md:items-center">
          <div
            ref={identityGroupRef}
            style={{ perspective: "1100px" }}
            className="w-full max-w-2xl pb-8 md:pb-0 text-center md:text-left space-y-3.5 opacity-0"
          >
            <h2
              ref={nameRef}
              className="text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold uppercase tracking-[0.04em] leading-[1.02] bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent"
              style={{
                filter: "drop-shadow(0 14px 30px rgba(0, 0, 0, 0.78))",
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
              className="text-lg sm:text-2xl font-medium tracking-wide text-slate-100"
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
        </div>

        {/* Bottom Controls: Separate Voice, Optional Music, Start with Sound if blocked, & Skip Intro */}
        <div className="flex flex-wrap items-center justify-between gap-3 pointer-events-auto">
          <div className="flex flex-wrap items-center gap-2">
            {audioBlocked && (
              <button
                type="button"
                onClick={() => audioRef.current?.startWithSound()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sky-500/90 hover:bg-sky-400 text-slate-950 text-[11px] font-semibold uppercase tracking-wider shadow-lg transition cursor-pointer"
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
