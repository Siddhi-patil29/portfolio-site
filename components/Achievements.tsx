"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand, Trophy } from "lucide-react";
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
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            {portfolio.cricket.heading}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
            Consistency, composure under pressure, and teamwork built through state-level cricket and competitive athletics.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Featured State-Level Cricket Trophy & Team Photograph */}
          <motion.div
            className="lg:col-span-5 studio-card rounded-3xl overflow-hidden flex flex-col justify-between"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-[#0f2744] to-[#0b3a2e] text-white">
              <div className="px-6 pt-5 pb-3 flex items-center justify-between text-xs uppercase tracking-wider text-emerald-200">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Trophy size={14} /> State Runner-Up Trophy
                </span>
                <span>2024–25 Season</span>
              </div>

              {portfolio.cricket.photos[0] && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className="relative w-full aspect-[4/3] overflow-hidden group block text-left"
                >
                  <Image
                    src={portfolio.cricket.photos[0].src}
                    alt={portfolio.cricket.photos[0].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover group-hover:scale-[1.03] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-white/95 line-clamp-1">
                      {portfolio.cricket.photos[0].title}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 text-[#0f172a] text-[11px] font-semibold shrink-0">
                      <Expand size={11} /> View Photo
                    </span>
                  </div>
                </button>
              )}

              <div className="px-6 py-4 flex items-center justify-between text-xs text-emerald-100">
                <span>U-19 Girls State Cricket</span>
                <span className="font-semibold">State 2nd Place · Runner-Up</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Achievement Cards & Verified Cricket/Award Photos */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              {portfolio.cricket.highlights.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.04 }}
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
                </motion.div>
              ))}
            </div>

            {portfolio.cricket.photos.length > 1 && (
              <div className="grid sm:grid-cols-2 gap-4">
                {portfolio.cricket.photos.slice(1).map((photo, offsetIdx) => {
                  const idx = offsetIdx + 1;
                  return (
                    <motion.div
                      key={photo.src}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ delay: offsetIdx * 0.06 }}
                      className="studio-card rounded-2xl overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="relative h-48 w-full bg-[var(--bg-muted)] block group overflow-hidden"
                      >
                        <Image
                          src={photo.src}
                          alt={photo.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 360px"
                          className="object-cover group-hover:scale-[1.03] transition duration-300"
                        />
                      </button>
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
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--btn-primary-bg)] text-white hover:opacity-90 transition shrink-0"
                        >
                          <Expand size={12} /> View Photo
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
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
