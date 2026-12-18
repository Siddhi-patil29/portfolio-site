"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";
import { Expand } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox from "./ImageLightbox";

const AboutStage3D = dynamic(() => import("./three/AboutStage3D"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="w-full h-[380px] sm:h-[430px] rounded-3xl bg-transparent"
    />
  ),
});

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 sm:py-24 px-4 sm:px-6 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
            01 · About Me
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)]">
            Mechanical Engineering Foundation &amp; Vision
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Borderless Integrated 3D Portrait & Interlocking Mechanical Gears + Academic Profile */}
          <motion.div
            className="lg:col-span-5 space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="relative w-full">
              <AboutStage3D sectionVisible={inView} />

              <button
                type="button"
                onClick={() => setPhotoIndex(0)}
                aria-label="View profile photo full size"
                className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)]/90 border border-[var(--border-hairline)] text-[var(--text-primary)] text-xs font-medium shadow-sm backdrop-blur-md hover:bg-[var(--bg-muted)] transition"
              >
                <Expand size={12} /> View Photo
              </button>
            </div>

            <div className="studio-card rounded-2xl p-5 sm:p-6 space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Academic Profile
              </p>
              <h3 className="text-base font-bold text-[var(--text-heading)]">
                KBTCOE, Nashik · SPPU (2025–2029)
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                First-Year CGPA:{" "}
                <strong className="text-[var(--text-primary)]">9.05 / 10</strong>{" "}
                (Sem I: 8.86 · Sem II: 9.23)
              </p>
            </div>
          </motion.div>

          {/* Right: Clean High-Readability About Summary & Engineering Focus Cards (No Overlapping Gears) */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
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
                  transition={{ delay: idx * 0.05 }}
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
            src: "/profile-kbtcoe.jpg",
            kind: "image",
            downloadName: "Siddhi_Patil_KBTCOE_Portrait.jpg",
          },
          {
            title: portfolio.profile.name,
            subtitle: `${portfolio.profile.title} · Formal Portrait`,
            src: portfolio.profile.profileImage,
            kind: "image",
            downloadName: "Siddhi_Patil_Portrait.jpg",
          },
        ]}
        activeIndex={photoIndex}
        onClose={() => setPhotoIndex(null)}
        onChangeIndex={setPhotoIndex}
      />
    </section>
  );
}
