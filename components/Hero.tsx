"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Compass,
  FileText,
  Github,
  Linkedin,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox, { LightboxItem } from "./ImageLightbox";

const TalkingHeroWidget = dynamic(() => import("./TalkingHeroWidget"), {
  ssr: false,
});

export default function Hero() {
  const [resumeIdx, setResumeIdx] = useState<number | null>(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speechTimeRef = useRef(-1);

  useEffect(() => {
    let rafId = 0;
    const syncTime = () => {
      if (audioRef.current && !audioRef.current.paused) {
        speechTimeRef.current = audioRef.current.currentTime;
        rafId = window.requestAnimationFrame(syncTime);
      } else {
        speechTimeRef.current = -1;
      }
    };

    if (audioPlaying) {
      rafId = window.requestAnimationFrame(syncTime);
    } else {
      speechTimeRef.current = -1;
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [audioPlaying]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const stopWelcomeAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    speechTimeRef.current = -1;
    setAudioPlaying(false);
  };

  const toggleWelcomeAudio = async () => {
    if (audioPlaying) {
      stopWelcomeAudio();
      return;
    }

    try {
      if (!audioRef.current) {
        audioRef.current = new Audio("/audio/siddhi-welcome.mp3");
        audioRef.current.onended = () => {
          speechTimeRef.current = -1;
          setAudioPlaying(false);
        };
        audioRef.current.onerror = () => {
          speechTimeRef.current = -1;
          setAudioPlaying(false);
        };
      }
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
      setAudioPlaying(true);
    } catch {
      setAudioPlaying(false);
    }
  };

  const replayCinematicIntro = () => {
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.removeItem("portfolio-intro-played");
      } catch {
        // ignore
      }
      window.dispatchEvent(new Event("portfolio-replay-intro"));
    }
  };

  const resumeItems: LightboxItem[] = [
    {
      title: `${portfolio.profile.name} — Curriculum Vitae`,
      subtitle: `${portfolio.profile.title} · ${portfolio.profile.leadershipRole}`,
      src: portfolio.profile.resumeUrl,
      kind: "pdf",
      downloadName: "Siddhi_Dattatray_Patil_Resume.pdf",
    },
  ];

  return (
    <section
      id="hero"
      className="relative z-10 min-h-[calc(100vh-5rem)] flex items-center pt-6 pb-16 sm:pt-10 sm:pb-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Identity Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)]/92 border border-[var(--border-hairline)] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              Mechanical Engineering · KBTCOE, Nashik
            </span>
          </div>

          <div className="space-y-2.5">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-4xl sm:text-5xl xl:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.04] text-[var(--text-heading)]"
            >
              {portfolio.profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-lg sm:text-xl font-medium text-[var(--text-primary)] tracking-tight"
            >
              {portfolio.profile.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="text-sm sm:text-base font-medium text-[var(--accent)]"
            >
              {portfolio.profile.leadershipRole}
            </motion.p>
          </div>

          <p className="text-base sm:text-lg font-medium text-[var(--text-heading)] border-l-2 border-[var(--accent)] pl-4 py-0.5 italic">
            “{portfolio.profile.tagline}”
          </p>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            {portfolio.profile.homeIntro}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] transition-colors shadow-xs"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setResumeIdx(0)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[var(--bg-surface)]/95 hover:bg-[var(--bg-muted)] text-[var(--text-heading)] border border-[var(--border-strong)] transition-colors shadow-xs cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>View Resume</span>
            </button>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[var(--bg-surface)]/95 hover:bg-[var(--bg-muted)] text-[var(--text-heading)] border border-[var(--border-hairline)] transition-colors shadow-xs"
            >
              <span>Let&apos;s Connect</span>
            </Link>
          </div>

          {/* Voice Welcome + Replay Intro */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={toggleWelcomeAudio}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                audioPlaying
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 text-[var(--text-secondary)] hover:text-[var(--text-heading)]"
              }`}
            >
              {audioPlaying ? (
                <>
                  <Square className="w-3 h-3 fill-current" />
                  <span>Stop Voice Intro</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <Play className="w-3 h-3" />
                  <span>Play Voice Introduction</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={replayCinematicIntro}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 text-[var(--text-secondary)] hover:text-[var(--text-heading)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay 3D Intro</span>
            </button>
          </div>

          {/* Highlights Strip */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-3 max-w-lg">
            <div className="rounded-xl p-2.5 sm:p-3 bg-[var(--bg-surface)]/88 border border-[var(--border-hairline)] backdrop-blur-xs">
              <p className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
                9.05
              </p>
              <p className="text-[10px] sm:text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mt-0.5">
                First-Year CGPA
              </p>
            </div>
            <div className="rounded-xl p-2.5 sm:p-3 bg-[var(--bg-surface)]/88 border border-[var(--border-hairline)] backdrop-blur-xs">
              <p className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
                2nd
              </p>
              <p className="text-[10px] sm:text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mt-0.5">
                U-19 State Cricket
              </p>
            </div>
            <div className="rounded-xl p-2.5 sm:p-3 bg-[var(--bg-surface)]/88 border border-[var(--border-hairline)] backdrop-blur-xs">
              <p className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
                2026–27
              </p>
              <p className="text-[10px] sm:text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mt-0.5">
                ISHRAE President-Elect
              </p>
            </div>
          </div>

          {/* External Profiles */}
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-[var(--text-secondary)]">
            <a
              href={portfolio.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <span className="text-[var(--border-strong)]">/</span>
            <a
              href={portfolio.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span className="text-[var(--border-strong)]">/</span>
            <a
              href={portfolio.profile.googleDev}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Google Developer Profile</span>
            </a>
          </div>
        </div>

        {/* Right Side Stage Spacer for Persistent 3D Gear Assembly */}
        <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[440px] flex items-end justify-center lg:justify-end pointer-events-none">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface)]/80 border border-[var(--border-hairline)] text-[11px] font-mono text-[var(--text-muted)] backdrop-blur-sm">
            <span>Move cursor to inspect 3D assembly</span>
            <ArrowDown className="w-3 h-3" />
          </div>
        </div>
      </div>

      <ImageLightbox
        items={resumeItems}
        activeIndex={resumeIdx}
        onClose={() => setResumeIdx(null)}
        onChangeIndex={setResumeIdx}
      />

      {audioPlaying && (
        <TalkingHeroWidget
          speechTimeRef={speechTimeRef}
          onStop={stopWelcomeAudio}
        />
      )}
    </section>
  );
}
