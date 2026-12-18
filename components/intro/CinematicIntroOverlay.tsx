"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import gsap from "gsap";
import { portfolio } from "@/data/portfolio";
import IntroStage3D from "./IntroStage3D";
import {
  AmbientIntroAudioController,
  type IntroAudioState,
} from "./AmbientIntroAudio";

const INTRO_SESSION_KEY = "portfolio-intro-played";
const TOTAL_DURATION_SEC = 10.0;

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
  const [audioState, setAudioState] = useState<IntroAudioState>("muted");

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

  const handleToggleAudio = useCallback(() => {
    audioRef.current?.toggleMute();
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

    // Initialize layered intro sound (mechanical startup, whoosh, chime, ambient pad)
    const audioController = new AmbientIntroAudioController(
      (next) => setAudioState(next),
      () => elapsedRef.current
    );
    audioRef.current = audioController;
    audioController.start();

    // Coordinated GSAP typography reveal alongside the 3D KBTCOE portrait & gears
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
          4.15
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
          4.2
        )
        .to(
          dividerRef.current,
          { opacity: 1, scaleX: 1, duration: 0.75, ease: "power2.out" },
          4.95
        )
        .to(
          titleRef.current,
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          5.2
        )
        .to(
          roleRef.current,
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          5.55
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
          8.1
        );
    }

    const startTime = performance.now();
    let rafId = 0;

    const advanceAt = (now: number) => {
      const elapsed = Math.min(TOTAL_DURATION_SEC, (now - startTime) / 1000);
      elapsedRef.current = elapsed;

      textTl.time(elapsed, false);
      audioController.syncTimeline(elapsed);

      if (elapsed >= 8.3 && !audioFadedRef.current) {
        audioFadedRef.current = true;
        audioController.fadeOut(1.55);
      }

      if (whiteCurtainRef.current) {
        const fade = elapsed >= 8.6 ? Math.min(1, (elapsed - 8.6) / 1.35) : 0;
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio cinematic 3D introduction"
      className="fixed inset-0 z-50 bg-[#10151e] text-white overflow-hidden select-none"
    >
      {/* Continuous 3D Mechanical Assembly + Seamless KBTCOE Portrait Scene */}
      <div className="absolute inset-0">
        <IntroStage3D
          elapsedRef={elapsedRef}
          isMobile={isMobile}
          fallback={<WebGLUnavailableStage />}
        />
      </div>

      {/* Subtle directional readability scrim (no solid boxes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0f17]/82 via-[#0b0f17]/38 to-transparent md:w-3/4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0b0f17]/80 via-[#0b0f17]/25 to-transparent"
      />

      {/* Single Bold Identity Lockup (Left Editorial Stack on Desktop, Lower-Center on Mobile) */}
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

        {/* Discreet Sound Toggle & Skip Intro */}
        <div className="flex items-center justify-between gap-4 pointer-events-auto">
          {audioState !== "unsupported" ? (
            <button
              type="button"
              onClick={handleToggleAudio}
              aria-pressed={audioState === "playing"}
              aria-label={
                audioState === "playing"
                  ? "Mute ambient audio"
                  : "Enable ambient audio"
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.15] border border-white/15 text-[11px] font-mono uppercase tracking-wider text-slate-200 backdrop-blur-md transition"
            >
              {audioState === "playing" ? (
                <>
                  <Volume2 size={13} className="text-sky-300" />
                  <span>Sound On</span>
                </>
              ) : (
                <>
                  <VolumeX size={13} className="text-slate-300" />
                  <span>{audioState === "blocked" ? "Enable Sound" : "Sound Off"}</span>
                </>
              )}
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={completeIntro}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.18] border border-white/15 text-[11px] font-mono uppercase tracking-wider text-slate-100 backdrop-blur-md transition"
          >
            Skip Intro <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Continuous Seamless Dissolve Veil Into Pure White Homepage */}
      <div
        ref={whiteCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-white opacity-0"
      />
    </div>
  );
}
