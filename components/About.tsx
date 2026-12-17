"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox from "./ImageLightbox";

export default function About() {
  const [photoOpen, setPhotoOpen] = useState(false);

  return (
    <section
      id="about"
      className="py-20 sm:py-24 px-4 sm:px-6 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
            01 · About Me
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)]">
            Mechanical Engineering Foundation &amp; Vision
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clean Portrait & Academic Summary Card (no CAD blueprint SVG) */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="studio-card rounded-3xl overflow-hidden">
              <button
                type="button"
                onClick={() => setPhotoOpen(true)}
                aria-label="View profile photo full size"
                className="group relative w-full aspect-[4/4] bg-white overflow-hidden block"
              >
                <Image
                  src={portfolio.profile.profileImage}
                  alt={portfolio.profile.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-top group-hover:scale-[1.03] transition duration-300"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition">
                  <Expand size={12} /> View Photo
                </span>
              </button>

              <div className="p-6 space-y-1.5 border-t border-[var(--border-hairline)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Academic Profile
                </p>
                <h3 className="text-base font-bold text-[var(--text-heading)]">
                  KBTCOE, Nashik · SPPU (2025–2029)
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  First-Year CGPA: <strong className="text-[var(--text-primary)]">9.05 / 10</strong> (Sem I: 8.86 · Sem II: 9.23)
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Bio & 6 Engineering Pillars */}
          <motion.div
            className="lg:col-span-8 space-y-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="studio-card rounded-3xl p-6 sm:p-8">
              <p className="text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
                {portfolio.about.summary}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {portfolio.about.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.04 }}
                  className="studio-card rounded-2xl p-5 space-y-1.5"
                >
                  <h3 className="text-sm font-semibold text-[var(--text-heading)]">
                    {pillar.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <ImageLightbox
        items={[
          {
            title: portfolio.profile.name,
            subtitle: `${portfolio.profile.title} · KBTCOE, Nashik`,
            src: portfolio.profile.profileImage,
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
