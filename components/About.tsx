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
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
            01 · About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Engineering Mindset &amp; Mechanical Foundation
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clean Blueprint Technical Illustration + Portrait */}
          <motion.div
            className="lg:col-span-5 space-y-5"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="studio-card rounded-3xl p-6 space-y-5">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => setPhotoOpen(true)}
                  aria-label="Enlarge profile photo"
                  className="group relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-white shrink-0"
                >
                  <Image
                    src={portfolio.profile.profileImage}
                    alt={portfolio.profile.name}
                    fill
                    sizes="112px"
                    className="object-cover object-top group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute bottom-1.5 right-1.5 p-1 rounded-md bg-black/60 text-white opacity-0 group-hover:opacity-100 transition">
                    <Expand size={12} />
                  </span>
                </button>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    KBTCOE, Nashik · SPPU
                  </p>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {portfolio.profile.shortName}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    First-Year CGPA: 9.05 / 10 · Mechanical Engineering
                  </p>
                </div>
              </div>

              {/* Clean Technical Exploded Piston Blueprint SVG */}
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-muted)]/60 bg-engineering-grid p-5">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-3">
                  <span>CAD Blueprint · Piston-Crank Schematic</span>
                  <span>DWG-ME-01</span>
                </div>
                <svg
                  viewBox="0 0 360 190"
                  className="w-full h-auto text-[var(--accent)]"
                  fill="none"
                  stroke="currentColor"
                >
                  {/* Center axis line */}
                  <line
                    x1="180"
                    y1="8"
                    x2="180"
                    y2="182"
                    strokeOpacity="0.35"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  {/* Cylinder sleeve outline */}
                  <rect
                    x="120"
                    y="16"
                    width="120"
                    height="82"
                    rx="4"
                    strokeOpacity="0.45"
                    strokeDasharray="3 3"
                    strokeWidth="1.2"
                  />
                  {/* Piston crown */}
                  <rect
                    x="136"
                    y="28"
                    width="88"
                    height="42"
                    rx="4"
                    strokeWidth="1.8"
                  />
                  <line x1="136" y1="38" x2="224" y2="38" strokeWidth="1.2" />
                  <line x1="136" y1="46" x2="224" y2="46" strokeWidth="1.2" />
                  {/* Connecting rod */}
                  <path
                    d="M172 70 L166 132 L194 132 L188 70 Z"
                    strokeWidth="1.5"
                  />
                  {/* Crank journal */}
                  <circle cx="180" cy="148" r="24" strokeWidth="1.6" />
                  <circle
                    cx="180"
                    cy="148"
                    r="10"
                    strokeWidth="1.4"
                    strokeOpacity="0.7"
                  />
                  {/* Dimension callouts */}
                  <line
                    x1="60"
                    y1="28"
                    x2="128"
                    y2="28"
                    strokeOpacity="0.5"
                    strokeWidth="1"
                  />
                  <text
                    x="16"
                    y="32"
                    fill="currentColor"
                    stroke="none"
                    fontSize="9"
                    opacity="0.75"
                  >
                    PISTON CROWN
                  </text>
                  <line
                    x1="204"
                    y1="148"
                    x2="262"
                    y2="148"
                    strokeOpacity="0.5"
                    strokeWidth="1"
                  />
                  <text
                    x="266"
                    y="151"
                    fill="currentColor"
                    stroke="none"
                    fontSize="9"
                    opacity="0.75"
                  >
                    CRANKSHAFT
                  </text>
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Right: Summary & 6 Pillars */}
          <motion.div
            className="lg:col-span-7 space-y-6"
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
              {portfolio.about.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="studio-card rounded-2xl p-5 space-y-1.5"
                >
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {pillar.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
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
