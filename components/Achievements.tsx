"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, Expand, Trophy } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox, { type LightboxItem } from "./ImageLightbox";

export default function Achievements() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = portfolio.cricket.photos.map((p) => ({
    title: p.title,
    subtitle: p.caption,
    src: p.src,
    kind: "image",
  }));

  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 px-4 sm:px-6 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400 mb-2">
            04 · Sports &amp; Competitive Discipline
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            {portfolio.cricket.heading}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
            Consistency, composure under pressure, and captaincy built through state-level cricket and competitive athletics.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clean Cricket Stadium Pitch Tactical Visual */}
          <motion.div
            className="lg:col-span-5 studio-card rounded-3xl overflow-hidden"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="p-6 bg-gradient-to-br from-emerald-900 to-emerald-950 text-white space-y-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-wider text-emerald-200">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Trophy size={14} /> State-Level Honors
                </span>
                <span>2024 Season</span>
              </div>

              {/* Clean Architectural Stadium Outfield & Pitch SVG */}
              <svg
                viewBox="0 0 320 200"
                className="w-full h-44 text-emerald-200"
                fill="none"
                stroke="currentColor"
              >
                <ellipse
                  cx="160"
                  cy="105"
                  rx="132"
                  ry="80"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="160"
                  cy="105"
                  rx="88"
                  ry="52"
                  strokeOpacity="0.3"
                  strokeDasharray="4 4"
                />
                <rect
                  x="146"
                  y="70"
                  width="28"
                  height="70"
                  rx="2"
                  fill="#d6b88d"
                  fillOpacity="0.35"
                  stroke="#e7cba9"
                  strokeWidth="1.2"
                />
                {/* Crease lines */}
                <line x1="140" y1="80" x2="180" y2="80" stroke="#f8fafc" strokeWidth="1.2" />
                <line x1="140" y1="130" x2="180" y2="130" stroke="#f8fafc" strokeWidth="1.2" />
                {/* Cricket ball */}
                <circle cx="230" cy="64" r="12" fill="#991b1b" stroke="#fca5a5" strokeWidth="1.2" />
                <path d="M222 56 Q230 64 238 72" stroke="#f8fafc" strokeWidth="1.1" />
              </svg>

              <div className="pt-2 border-t border-emerald-700/60 flex items-center justify-between text-xs text-emerald-100">
                <span>U-19 Girls State Cricket</span>
                <span className="font-semibold">State 2nd Place · DSO Captain</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Achievement Cards & Photo Gallery */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              {portfolio.cricket.highlights.map((item) => (
                <div
                  key={item.title}
                  className="studio-card rounded-2xl p-5 space-y-2"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-600/10 text-emerald-700 dark:text-emerald-300 border border-emerald-600/25">
                    {item.badge}
                  </span>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {portfolio.cricket.photos.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {portfolio.cricket.photos.map((photo, idx) => (
                  <div
                    key={photo.src}
                    className="studio-card rounded-2xl overflow-hidden"
                  >
                    <div className="relative h-48 w-full bg-[var(--bg-muted)]">
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                          {photo.title}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] truncate">
                          {photo.caption}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--accent)] text-white hover:opacity-90 transition shrink-0"
                      >
                        <Expand size={12} /> View Photo
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="studio-card rounded-2xl p-4 flex items-center gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                <Camera size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>
                  Cricket match &amp; trophy photos are not uploaded yet. Once shared, they will appear here with an interactive lightbox viewer.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
