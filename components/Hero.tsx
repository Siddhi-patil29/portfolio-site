"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Eye, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox from "./ImageLightbox";

export default function Hero() {
  const { profile } = portfolio;
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-[82vh] flex items-center py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full space-y-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          {/* Editorial Mechanical Identity over Integrated 3D Gear Background */}
          <motion.div
            className="lg:col-span-8 space-y-5"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)]">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              <span>{profile.location}</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl xl:text-[4.25rem] font-bold tracking-tight leading-[1.03] text-[var(--text-heading)]">
                {profile.name}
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

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl bg-[var(--bg-page)]/60 backdrop-blur-[2px] rounded-xl py-1">
              {profile.heroIntro}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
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

            {/* Primary Highlights for Recruiter Clarity */}
            <div className="grid grid-cols-3 gap-3 max-w-lg pt-1">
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

            {/* Verified Profile Links */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-medium text-[var(--text-secondary)]">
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

          {/* Right bottom anchor over 3D gear background */}
          <motion.div
            className="lg:col-span-4 flex lg:justify-end pt-2 lg:pb-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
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
    </section>
  );
}
