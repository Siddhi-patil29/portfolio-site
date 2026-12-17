"use client";

import { memo, useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Expand, Eye, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import ImageLightbox from "./ImageLightbox";

const NAME_WORDS = [
  { text: "SIDDHI", metallic: false, offset: 0 },
  { text: "DATTATRAY", metallic: false, offset: 6 },
  { text: "PATIL", metallic: true, offset: 15 },
];

const EASE_STUDIO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HeroPortrait = memo(function HeroPortrait({
  motionEnabled,
  skipIntro,
  onOpenLightbox,
}: {
  motionEnabled: boolean;
  skipIntro: boolean;
  onOpenLightbox: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!motionEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 10).toFixed(2)),
      ry: Number((px * 12).toFixed(2)),
    });
  };

  return (
    <motion.div
      initial={skipIntro ? false : { opacity: 0, scale: 0.88, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: skipIntro ? 0 : 0.55, delay: skipIntro ? 0 : 0.05, ease: EASE_STUDIO }}
      className="shrink-0"
    >
      <motion.div
        animate={motionEnabled ? { y: [0, -5, 0] } : { y: 0 }}
        transition={
          motionEnabled
            ? { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0 }
        }
      >
        <button
          type="button"
          onClick={onOpenLightbox}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          aria-label="View profile photo full size"
          style={{
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
          className="group relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-[var(--border-hairline)] bg-white shadow-[0_18px_36px_-14px_rgba(15,39,68,0.28)] dark:shadow-[0_18px_36px_-14px_rgba(0,0,0,0.75)] transition-transform duration-200 ease-out block"
        >
          <Image
            src={portfolio.profile.profileImage}
            alt={portfolio.profile.name}
            fill
            priority
            sizes="112px"
            className="object-cover object-top group-hover:scale-105 transition duration-300"
          />
          <span className="absolute bottom-1.5 right-1.5 p-1 rounded-full bg-black/65 text-white opacity-0 group-hover:opacity-100 transition">
            <Expand size={10} />
          </span>
        </button>
      </motion.div>
    </motion.div>
  );
});

export default function Hero() {
  const { profile } = portfolio;
  const { motionEnabled } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [introSkipped, setIntroSkipped] = useState(false);
  const [introSettled, setIntroSettled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroSettled(true), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  const skipIntro = introSkipped || !motionEnabled;

  return (
    <section
      id="hero"
      className="relative min-h-[84vh] flex items-center py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full space-y-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          {/* Left / Center-Left Column: Coordinated Opening Sequence */}
          <div className="lg:col-span-8 space-y-5">
            {/* Step 1: Real Profile Photograph + Location + Optional Skip Intro */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <HeroPortrait
                motionEnabled={motionEnabled}
                skipIntro={skipIntro}
                onOpenLightbox={() => setPhotoOpen(true)}
              />

              <motion.div
                initial={skipIntro ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: skipIntro ? 0 : 0.4,
                  delay: skipIntro ? 0 : 0.16,
                  ease: EASE_STUDIO,
                }}
                className="space-y-1.5"
              >
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                  <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                  <span>{profile.location}</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  KBTCOE, Nashik · Savitribai Phule Pune University
                </p>
                {!introSettled && !skipIntro && (
                  <button
                    type="button"
                    onClick={() => setIntroSkipped(true)}
                    className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4 transition"
                  >
                    Skip intro
                  </button>
                )}
              </motion.div>
            </div>

            {/* Step 2, 3, 4: Letter-by-letter Name + Degree + ISHRAE Role */}
            <div className="space-y-2">
              <h1
                aria-label={profile.name}
                className="text-4xl sm:text-6xl xl:text-[4.1rem] font-bold tracking-tight leading-[1.05] text-[var(--text-heading)] flex flex-wrap gap-x-3.5 sm:gap-x-4"
              >
                {NAME_WORDS.map((word) => (
                  <span key={word.text} className="inline-flex whitespace-nowrap">
                    {word.text.split("").map((ch, i) => {
                      const charDelay = 0.22 + (word.offset + i) * 0.018;
                      return (
                        <span key={`${word.text}-${i}`} className="inline-block overflow-hidden">
                          <motion.span
                            initial={skipIntro ? false : { opacity: 0, y: "100%" }}
                            animate={{ opacity: 1, y: "0%" }}
                            transition={{
                              duration: skipIntro ? 0 : 0.42,
                              delay: skipIntro ? 0 : charDelay,
                              ease: EASE_STUDIO,
                            }}
                            className={`inline-block ${
                              word.metallic
                                ? "bg-gradient-to-r from-[#0f2744] via-[#2c5484] to-[#0f2744] dark:from-white dark:via-[#7dd3fc] dark:to-white bg-clip-text text-transparent"
                                : ""
                            }`}
                          >
                            {ch}
                          </motion.span>
                        </span>
                      );
                    })}
                  </span>
                ))}
              </h1>

              <div className="overflow-hidden">
                <motion.p
                  initial={skipIntro ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: skipIntro ? 0 : 0.45,
                    delay: skipIntro ? 0 : 0.68,
                    ease: EASE_STUDIO,
                  }}
                  className="text-xl sm:text-2xl font-medium text-[var(--text-primary)]"
                >
                  {profile.title}
                </motion.p>
              </div>

              <div className="overflow-hidden">
                <motion.p
                  initial={skipIntro ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: skipIntro ? 0 : 0.45,
                    delay: skipIntro ? 0 : 0.82,
                    ease: EASE_STUDIO,
                  }}
                  className="text-sm sm:text-base font-medium text-[var(--accent)]"
                >
                  {profile.leadershipRole}
                </motion.p>
              </div>
            </div>

            {/* Step 5: Tagline & Introduction */}
            <motion.p
              initial={skipIntro ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: skipIntro ? 0 : 0.48,
                delay: skipIntro ? 0 : 0.96,
                ease: EASE_STUDIO,
              }}
              className="font-editorial italic text-2xl sm:text-3xl text-[var(--text-primary)] border-l-2 border-cyan-600 dark:border-cyan-400 pl-4 max-w-2xl"
            >
              &ldquo;{profile.tagline}&rdquo;
            </motion.p>

            <motion.p
              initial={skipIntro ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: skipIntro ? 0 : 0.45,
                delay: skipIntro ? 0 : 1.08,
                ease: EASE_STUDIO,
              }}
              className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl bg-[var(--bg-page)]/65 backdrop-blur-[2px] rounded-xl py-1"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Step 6: CTAs + Highlights + Verified Profile Links */}
            <motion.div
              initial={skipIntro ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: skipIntro ? 0 : 0.48,
                delay: skipIntro ? 0 : 1.18,
                ease: EASE_STUDIO,
              }}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--btn-primary-bg)] text-white text-sm font-medium hover:opacity-90 transition shadow-sm"
                >
                  Explore My Work <ArrowRight size={16} />
                </a>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full studio-card text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
                >
                  <Eye size={16} />
                  View Resume
                </button>

                <a
                  href={profile.resumeUrl}
                  download="Siddhi_Patil_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
                >
                  <Download size={15} />
                  Download Resume
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
                >
                  <Mail size={16} />
                  Contact Me
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-lg">
                <div className="rounded-2xl bg-[var(--bg-surface)]/85 border border-[var(--border-hairline)] px-4 py-3 backdrop-blur-xs">
                  <p className="text-lg sm:text-xl font-bold text-[var(--text-heading)]">
                    9.05
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    First-year CGPA
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--bg-surface)]/85 border border-[var(--border-hairline)] px-4 py-3 backdrop-blur-xs">
                  <p className="text-lg sm:text-xl font-bold text-[var(--text-heading)]">
                    2nd
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    State-level cricket
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--bg-surface)]/85 border border-[var(--border-hairline)] px-4 py-3 backdrop-blur-xs">
                  <p className="text-lg sm:text-xl font-bold text-[var(--text-heading)]">
                    2026–27
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    ISHRAE leadership
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[var(--text-secondary)]">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--border-hairline)] transition"
                >
                  LinkedIn
                </a>
                <span>·</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--border-hairline)] transition"
                >
                  GitHub
                </a>
                <span>·</span>
                <a
                  href={profile.googleDev}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--border-hairline)] transition"
                >
                  Google Developer Profile
                </a>
                <span>·</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--border-hairline)] transition"
                >
                  Email
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right bottom anchor over 3D gear background */}
          <motion.div
            className="lg:col-span-4 flex lg:justify-end pt-2 lg:pb-1"
            initial={skipIntro ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: skipIntro ? 0 : 0.6, delay: skipIntro ? 0 : 1.3 }}
          >
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
            >
              Scroll to explore <ArrowDown size={13} />
            </a>
          </motion.div>
        </div>
      </div>

      <ImageLightbox
        items={[
          {
            title: `${profile.shortName} – Resume`,
            subtitle: `${profile.title} · KBTCOE, Nashik`,
            src: profile.resumeUrl,
            kind: "pdf",
            downloadName: "Siddhi_Patil_Resume.pdf",
          },
        ]}
        activeIndex={resumeOpen ? 0 : null}
        onClose={() => setResumeOpen(false)}
        onChangeIndex={() => {}}
      />

      <ImageLightbox
        items={[
          {
            title: profile.name,
            subtitle: `${profile.title} · KBTCOE, Nashik`,
            src: profile.profileImage,
            kind: "image",
            downloadName: "Siddhi_Patil_Portrait.jpg",
          },
        ]}
        activeIndex={photoOpen ? 0 : null}
        onClose={() => setPhotoOpen(false)}
        onChangeIndex={() => {}}
      />
    </section>
  );
}
