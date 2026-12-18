"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  FileText,
  Github,
  Linkedin,
  Maximize2,
  RotateCcw,
  User,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox, { LightboxItem } from "./ImageLightbox";
import { useTheme } from "./ThemeProvider";

const FLOATING_BADGES = [
  { label: "AutoCAD 2D / 3D", position: "-left-4 top-6" },
  { label: "HVAC&R Systems", position: "-right-3 top-20" },
  { label: "MATLAB · CFD", position: "-left-3 bottom-24" },
  { label: "EV & Solar PV", position: "-right-3 bottom-10" },
];

export default function Hero() {
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const { motionEnabled } = useTheme();

  const replayCinematicIntro = () => {
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.removeItem("portfolio-intro-played");
      } catch {
        // ignore storage errors
      }
      window.dispatchEvent(new Event("portfolio-replay-intro"));
    }
  };

  const modalItems: LightboxItem[] = [
    {
      title: `${portfolio.profile.name} — Curriculum Vitae`,
      subtitle: `${portfolio.profile.title} · ${portfolio.profile.leadershipRole}`,
      src: portfolio.profile.resumeUrl,
      kind: "pdf",
      downloadName: "Siddhi_Dattatray_Patil_Resume.pdf",
    },
    {
      title: portfolio.profile.name,
      subtitle: `${portfolio.profile.title} · KBTCOE, Nashik`,
      src: portfolio.profile.profileImage,
      kind: "image",
    },
  ];

  return (
    <section
      id="hero"
      className="relative z-10 min-h-[calc(100vh-5rem)] flex items-center pt-6 pb-16 sm:pt-10 sm:pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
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
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] transition-colors shadow-xs"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-[var(--bg-surface)]/95 hover:bg-[var(--bg-muted)] text-[var(--text-heading)] border border-[var(--border-strong)] transition-colors shadow-xs"
            >
              <User className="w-4 h-4" />
              <span>About Me</span>
            </Link>

            <button
              type="button"
              onClick={() => setModalIdx(0)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-[var(--bg-surface)]/95 hover:bg-[var(--bg-muted)] text-[var(--text-heading)] border border-[var(--border-hairline)] transition-colors shadow-xs cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>View Resume</span>
            </button>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-[var(--bg-surface)]/95 hover:bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-heading)] border border-[var(--border-hairline)] transition-colors shadow-xs"
            >
              <span>Let&apos;s Connect</span>
            </Link>
          </div>

          {/* Highlights Strip */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-2 max-w-lg">
            <div className="rounded-xl p-2.5 sm:p-3 bg-[var(--bg-surface)]/90 border border-[var(--border-hairline)] backdrop-blur-xs">
              <p className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
                9.05
              </p>
              <p className="text-[10px] sm:text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mt-0.5">
                First-Year CGPA
              </p>
            </div>
            <div className="rounded-xl p-2.5 sm:p-3 bg-[var(--bg-surface)]/90 border border-[var(--border-hairline)] backdrop-blur-xs">
              <p className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
                2nd
              </p>
              <p className="text-[10px] sm:text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mt-0.5">
                U-19 State Cricket
              </p>
            </div>
            <div className="rounded-xl p-2.5 sm:p-3 bg-[var(--bg-surface)]/90 border border-[var(--border-hairline)] backdrop-blur-xs">
              <p className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
                2026–27
              </p>
              <p className="text-[10px] sm:text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mt-0.5">
                ISHRAE President-Elect
              </p>
            </div>
          </div>

          {/* External Profiles & Subtle Replay Intro Control */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 max-w-2xl">
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--text-secondary)]">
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
                <span>Google Dev</span>
              </a>
            </div>

            <button
              type="button"
              onClick={replayCinematicIntro}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 text-[var(--text-secondary)] hover:text-[var(--text-heading)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay Intro</span>
            </button>
          </div>
        </div>

        {/* Right Visual Stage: Framed Formal Portrait + Floating Technical Pills over 3D Gears */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[330px] sm:max-w-[360px]">
            <div className="studio-card rounded-3xl overflow-hidden shadow-xl group">
              <button
                type="button"
                onClick={() => setModalIdx(1)}
                aria-label="Inspect full portrait photograph"
                className="relative w-full aspect-[4/5] bg-[var(--bg-muted)] overflow-hidden block cursor-zoom-in"
              >
                <img
                  src={portfolio.profile.profileImage}
                  alt={`${portfolio.profile.name} — Formal Portrait`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end justify-between text-white">
                  <div className="text-left">
                    <p className="text-xs font-semibold">
                      {portfolio.profile.shortName}
                    </p>
                    <p className="text-[11px] text-white/80">
                      B.Tech Mechanical Engineering
                    </p>
                  </div>
                  <span className="p-1.5 rounded-full bg-white/15 backdrop-blur-xs">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            </div>

            {/* Subtle Floating Tech Indicators (desktop/tablet) */}
            {FLOATING_BADGES.map((badge, idx) => (
              <motion.div
                key={badge.label}
                animate={
                  motionEnabled
                    ? { y: [0, idx % 2 === 0 ? -5 : 5, 0] }
                    : undefined
                }
                transition={{
                  duration: 3.6 + idx * 0.45,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono bg-[var(--bg-surface)]/95 border border-[var(--border-strong)] text-[var(--text-heading)] shadow-md backdrop-blur-md absolute ${badge.position}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span>{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={modalItems}
        activeIndex={modalIdx}
        onClose={() => setModalIdx(null)}
        onChangeIndex={setModalIdx}
      />
    </section>
  );
}
