"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Expand, Eye, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox from "./ImageLightbox";

export default function Hero() {
  const { profile } = portfolio;
  const [resumeOpen, setResumeOpen] = useState(false);
  const [carOpen, setCarOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 8).toFixed(2)),
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[84vh] flex items-center py-12 sm:py-18 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Editorial Identity */}
        <motion.div
          className="lg:col-span-6 space-y-6 text-center lg:text-left"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {profile.location}
            </p>
            <h1 className="text-4xl sm:text-5xl xl:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-[var(--text-heading)]">
              {profile.name}
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-[var(--text-primary)]">
              {profile.title}
            </p>
            <p className="text-sm sm:text-base font-medium text-[var(--accent)]">
              {profile.leadershipRole}
            </p>
          </div>

          <p className="text-lg sm:text-xl font-medium text-[var(--text-primary)] border-l-2 border-[var(--accent)] pl-4 max-w-xl mx-auto lg:mx-0">
            &ldquo;{profile.tagline}&rdquo;
          </p>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto lg:mx-0">
            {profile.heroIntro}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--btn-primary-bg)] text-white text-sm font-medium hover:opacity-90 transition shadow-sm"
            >
              Explore Projects <ArrowRight size={16} />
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
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-[var(--border-hairline)] text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
            >
              <Download size={15} />
              Download PDF
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border-hairline)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>

          {/* Verified Profile Links */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 pt-2 text-xs font-medium text-[var(--text-secondary)]">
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
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--border-hairline)] transition"
            >
              LinkedIn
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

        {/* Right Column: Photorealistic Automotive Engineering Studio Render */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65 }}
        >
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            className="studio-card rounded-3xl overflow-hidden transition-transform duration-300 ease-out relative group"
          >
            <div className="relative aspect-[16/10] w-full bg-[var(--bg-muted)]">
              <Image
                src="/images/hero-sports-car.jpg"
                alt="Luxury metallic sports coupe automotive engineering studio render"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover dark:brightness-90 dark:contrast-105 transition duration-500 group-hover:scale-[1.02]"
              />
              <button
                type="button"
                onClick={() => setCarOpen(true)}
                aria-label="Inspect automotive studio render full screen"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)]/90 border border-[var(--border-hairline)] text-[var(--text-primary)] text-xs font-medium shadow-sm backdrop-blur-sm opacity-90 hover:opacity-100 transition"
              >
                <Expand size={12} /> Inspect Studio View
              </button>
            </div>
          </div>
        </motion.div>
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
            title: "Automotive Engineering Studio Concept",
            subtitle: "Aerodynamic coupe surface & precision chassis design aesthetic",
            src: "/images/hero-sports-car.jpg",
            kind: "image",
            downloadName: "automotive-studio-render.jpg",
          },
        ]}
        activeIndex={carOpen ? 0 : null}
        onClose={() => setCarOpen(false)}
        onChangeIndex={() => {}}
      />
    </section>
  );
}
