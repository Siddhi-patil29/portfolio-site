"use client";

import { memo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Expand, Eye, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import ImageLightbox from "./ImageLightbox";

const NAME_WORDS = [
  { text: "SIDDHI", metallic: false },
  { text: "DATTATRAY", metallic: false },
  { text: "PATIL", metallic: true },
];

const HeroPortrait = memo(function HeroPortrait({
  motionEnabled,
  onOpenLightbox,
}: {
  motionEnabled: boolean;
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
      animate={motionEnabled ? { y: [0, -5, 0] } : { y: 0 }}
      transition={
        motionEnabled
          ? { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0 }
      }
      className="shrink-0"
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
  );
});

export default function Hero() {
  const { profile } = portfolio;
  const { motionEnabled } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-[84vh] flex items-center py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full space-y-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          {/* Editorial Mechanical Identity over Integrated 3D Gears */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <HeroPortrait
                motionEnabled={motionEnabled}
                onOpenLightbox={() => setPhotoOpen(true)}
              />

              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                  <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                  <span>{profile.location}</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  KBTCOE, Nashik · Savitribai Phule Pune University
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h1
                aria-label={profile.name}
                className="text-4xl sm:text-6xl xl:text-[4.1rem] font-bold tracking-tight leading-[1.05] text-[var(--text-heading)] flex flex-wrap gap-x-3.5 sm:gap-x-4"
              >
                {NAME_WORDS.map((word) => (
                  <span
                    key={word.text}
                    className={
                      word.metallic
                        ? "whitespace-nowrap bg-gradient-to-r from-[#0f2744] via-[#2c5484] to-[#0f2744] dark:from-white dark:via-[#7dd3fc] dark:to-white bg-clip-text text-transparent"
                        : "whitespace-nowrap"
                    }
                  >
                    {word.text}
                  </span>
                ))}
              </h1>

              <p className="text-xl sm:text-2xl font-medium text-[var(--text-primary)]">
                {profile.title}
              </p>

              <p className="text-sm sm:text-base font-medium text-[var(--accent)]">
                {profile.leadershipRole}
              </p>
            </div>

            <p className="font-editorial italic text-2xl sm:text-3xl text-[var(--text-primary)] border-l-2 border-cyan-600 dark:border-cyan-400 pl-4 max-w-2xl">
              &ldquo;{profile.tagline}&rdquo;
            </p>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl bg-[var(--bg-page)]/65 backdrop-blur-[2px] rounded-xl py-1">
              {profile.heroIntro}
            </p>

            <div className="space-y-5">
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
            </div>
          </div>

          {/* Right bottom anchor over 3D gear background */}
          <div className="lg:col-span-4 flex lg:justify-end pt-2 lg:pb-1">
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
            >
              Scroll to explore <ArrowDown size={13} />
            </a>
          </div>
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
