"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import IntroStage3D from "./IntroStage3D";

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

function WebGLUnavailableStage({ phase }: { phase: number }) {
  return (
    <div className="absolute inset-0 bg-[#06090f] flex items-center justify-center">
      {phase >= 1 && (
        <div className="relative w-40 h-40 rounded-2xl overflow-hidden border-2 border-slate-500/60 shadow-2xl -translate-y-24">
          <Image
            src={portfolio.profile.profileImage}
            alt={portfolio.profile.name}
            fill
            priority
            sizes="160px"
            className="object-cover object-top"
          />
        </div>
      )}
    </div>
  );
}

export default function CinematicIntroOverlay() {
  const mounted = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);
  // phase: 0 (0-2s darkness/gears), 1 (2-5s photo), 2 (5-7s name), 3 (7-9s identity), 4 (9-10s dissolve)
  const [phase, setPhase] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const elapsedRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const whiteCurtainRef = useRef<HTMLDivElement | null>(null);
  const timerLabelRef = useRef<HTMLSpanElement | null>(null);

  const initialEligibility = mounted ? shouldPlayIntroOnClient() : false;
  const active = mounted && initialEligibility && !dismissed;

  const completeIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
      document.documentElement.removeAttribute("data-intro-pending");
    } catch {
      // ignore storage errors
    }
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

    const startTime = performance.now();
    let rafId = 0;
    let lastPhase = 0;

    // Fallback interval + rAF ensures smooth timer updates even under headless timer throttling
    const advanceAt = (now: number) => {
      const elapsed = Math.min(TOTAL_DURATION_SEC, (now - startTime) / 1000);
      elapsedRef.current = elapsed;

      const nextPhase =
        elapsed >= 9.0
          ? 4
          : elapsed >= 7.0
            ? 3
            : elapsed >= 5.0
              ? 2
              : elapsed >= 2.0
                ? 1
                : 0;

      if (nextPhase !== lastPhase) {
        lastPhase = nextPhase;
        setPhase(nextPhase);
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${(elapsed / TOTAL_DURATION_SEC) * 100}%`;
      }

      if (timerLabelRef.current) {
        const secs = Math.min(10, Math.floor(elapsed)).toString().padStart(2, "0");
        timerLabelRef.current.textContent = `00:${secs} / 00:10`;
      }

      // Smooth 9.0s -> 10.0s dissolve into Pure White homepage
      if (whiteCurtainRef.current) {
        const fade = elapsed >= 9.0 ? Math.min(1, (elapsed - 9.0) / 0.95) : 0;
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
    }, 100);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(intervalId);
      window.removeEventListener("resize", updateViewport);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mounted, initialEligibility, completeIntro]);

  // Remove overlay completely after completion so homepage has zero blocking layer
  if (!active) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio cinematic 3D introduction"
      className="fixed inset-0 z-50 bg-[#06090f] text-white overflow-hidden select-none"
    >
      {/* Full-Screen 3D WebGL Scene */}
      <div className="absolute inset-0">
        <IntroStage3D
          elapsedRef={elapsedRef}
          isMobile={isMobile}
          fallback={<WebGLUnavailableStage phase={phase} />}
        />
      </div>

      {/* Synchronized 3D Perspective Typography HUD (Acts 3 & 4: 5–9s) */}
      <div className="relative z-10 h-full w-full pointer-events-none flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10">
        {/* Top bar */}
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-slate-300/80">
          <span>Mechanical Engineering Portfolio</span>
          <span ref={timerLabelRef}>00:00 / 00:10</span>
        </div>

        {/* Lower-Center Dramatic 3D Depth Name & Professional Identity */}
        <div className="mt-auto mb-12 sm:mb-16 text-center space-y-4">
          {phase >= 1 && phase < 2 && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs sm:text-sm font-mono uppercase tracking-[0.26em] text-sky-300/90"
            >
              Siddhi Dattatray Patil · Identity
            </motion.p>
          )}

          {phase >= 2 && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.86,
                y: 28,
                rotateX: 28,
              }}
              animate={{
                opacity: phase >= 4 ? 0 : 1,
                scale: 1,
                y: 0,
                rotateX: 0,
              }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 1100 }}
              className="space-y-3"
            >
              <h2
                className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.06em] uppercase bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent"
                style={{
                  filter: "drop-shadow(0 10px 24px rgba(0, 0, 0, 0.85))",
                }}
              >
                {portfolio.profile.name}
              </h2>

              {phase >= 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: phase >= 4 ? 0 : 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-1.5"
                >
                  <div className="w-24 h-px mx-auto bg-gradient-to-r from-transparent via-sky-400/70 to-transparent mb-2.5" />
                  <p className="text-lg sm:text-2xl font-medium tracking-wide text-slate-100">
                    {portfolio.profile.title}
                  </p>
                  <p className="text-xs sm:text-base font-mono uppercase tracking-[0.16em] text-sky-300">
                    {portfolio.profile.leadershipRole}
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </div>

        {/* Bottom Progress & Skip Intro CTA */}
        <div className="flex items-center justify-between gap-4 pointer-events-auto">
          <div className="flex-1 max-w-xs h-1 rounded-full bg-white/15 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-0 bg-gradient-to-r from-slate-300 to-sky-400"
            />
          </div>

          <button
            type="button"
            onClick={completeIntro}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-mono uppercase tracking-wider text-white backdrop-blur-md transition"
          >
            Skip Intro <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* 9-10s Smooth Dissolve Into Pure White Portfolio Homepage */}
      <div
        ref={whiteCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-white opacity-0"
      />
    </div>
  );
}
