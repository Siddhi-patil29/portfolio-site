"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Compass } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { AboutViewport } from "./three/DynamicViewports";

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [explosionFactor, setExplosionFactor] = useState(0.55);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const mapped = Math.min(1, Math.max(0.15, latest * 1.15));
    setExplosionFactor(Number(mapped.toFixed(2)));
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 px-6 bg-[#0a0e16] border-t border-slate-800/70 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-sky-400 font-semibold mb-2">
            01 · Engineering Identity
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            About Me &amp; Mechanical Blueprint
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: Interactive Exploded 3D Mechanical Assembly */}
          <motion.div
            className="lg:col-span-5 space-y-4"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="h-[360px] sm:h-[420px] rounded-3xl glass-panel relative overflow-hidden">
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-[#07090d]/85 border border-slate-700/60 text-[11px] uppercase tracking-wider text-slate-300">
                <Compass size={12} className="text-sky-400" />
                Exploded Piston Assembly
              </div>
              <AboutViewport explosionFactor={explosionFactor} />
            </div>

            <div className="glass-panel rounded-2xl px-4 py-3 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-300 font-medium">
                Exploded View Separation
              </span>
              <input
                type="range"
                min={0.15}
                max={1}
                step={0.05}
                value={explosionFactor}
                onChange={(e) => setExplosionFactor(Number(e.target.value))}
                aria-label="Adjust exploded mechanical assembly separation"
                className="w-40 accent-sky-400 cursor-pointer"
              />
            </div>
          </motion.div>

          {/* Right: Profile & 6 Engineering Pillars */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-sky-400/35 bg-white shrink-0 shadow-lg">
                <Image
                  src={portfolio.profile.profileImage}
                  alt={`${portfolio.profile.name} portrait`}
                  fill
                  sizes="128px"
                  className="object-cover object-top"
                />
              </div>
              <div className="text-center sm:text-left space-y-2">
                <span className="inline-block text-xs font-semibold uppercase tracking-widest text-sky-400">
                  KBTCOE, Nashik · CGPA 9.05 / 10 (First Year)
                </span>
                <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                  {portfolio.about.summary}
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {portfolio.about.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="rounded-2xl bg-[#111620]/80 border border-slate-800 hover:border-sky-500/40 p-4 transition"
                >
                  <h3 className="text-sm font-semibold text-white mb-1">
                    {pillar.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
