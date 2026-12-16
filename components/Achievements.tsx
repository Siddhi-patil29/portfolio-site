"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Trophy, Camera } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { CricketViewport } from "./three/DynamicViewports";

export default function Achievements() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [lightsBoost, setLightsBoost] = useState(0.5);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.min(1.35, Math.max(0.35, 0.35 + latest));
    setLightsBoost(Number(clamped.toFixed(2)));
  });

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="py-24 px-6 bg-gradient-to-b from-[#070b0f] via-[#091311] to-[#07090d] border-t border-slate-800/70 relative overflow-hidden"
    >
      {/* Subtle stadium floodlight atmospheric glow */}
      <div
        aria-hidden="true"
        style={{ opacity: Math.min(0.45, lightsBoost * 0.3) }}
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[280px] rounded-full bg-emerald-400/20 blur-[130px] transition-opacity"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-emerald-400 font-semibold mb-2">
            04 · Sports &amp; Competitive Discipline
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            {portfolio.cricket.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Discipline, composure under pressure, teamwork, and captaincy forged on state-level cricket pitches and track competitions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: 3D Cricket Stadium */}
          <motion.div
            className="lg:col-span-6 h-[380px] sm:h-[440px] rounded-3xl glass-panel border-emerald-500/25 overflow-hidden relative"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-[#07090d]/85 border border-emerald-500/30 text-[11px] uppercase tracking-wider text-emerald-300">
              <Trophy size={12} />
              <span>3D Stadium Floodlights · {Math.round(lightsBoost * 75)}%</span>
            </div>
            <CricketViewport lightsBoost={lightsBoost} />
          </motion.div>

          {/* Right: Achievement Cards & Photo Gallery Slot */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {portfolio.cricket.highlights.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="rounded-2xl glass-panel p-5 border border-emerald-500/20 hover:border-emerald-400/50 transition"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-3">
                    {item.badge}
                  </span>
                  <h3 className="text-base font-bold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            {portfolio.cricket.photos.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {portfolio.cricket.photos.map((photo) => (
                  <div
                    key={photo.src}
                    className="rounded-2xl overflow-hidden glass-panel border border-emerald-500/25"
                  >
                    <div className="relative h-48 w-full">
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-semibold text-white">
                        {photo.title}
                      </p>
                      <p className="text-xs text-slate-400">{photo.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-emerald-500/35 bg-[#0c1412]/70 p-4 flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                <Camera size={18} className="text-emerald-400 shrink-0" />
                <span>
                  Cricket match &amp; trophy photos ready for showcase — upload your cricket photo anytime to display it directly in this gallery.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
