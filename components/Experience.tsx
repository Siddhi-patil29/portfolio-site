"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ExperienceViewport } from "./three/DynamicViewports";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 bg-[#07090d] bg-blueprint-grid border-t border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-sky-400 font-semibold mb-2">
            08 · Professional Development
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Experience &amp; Engineering Practice
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: 3D Industrial Workstation */}
          <div className="lg:col-span-5 h-[340px] sm:h-[400px] rounded-3xl glass-panel overflow-hidden relative">
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#07090d]/85 border border-slate-700/60 text-[11px] uppercase tracking-wider text-sky-300">
              3D CAD &amp; Prompt Engineering Desk
            </div>
            <ExperienceViewport />
          </div>

          {/* Right: Verified Internship & Practice Cards */}
          <div className="lg:col-span-7 space-y-5">
            {portfolio.experience.map((exp, idx) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="glass-panel rounded-2xl p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
                    <Briefcase size={14} /> {exp.type}
                  </span>
                  <span className="px-3 py-0.5 rounded-full text-xs font-medium bg-[#0b1018] text-slate-300 border border-slate-700">
                    {exp.period}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                  <p className="text-sm font-medium text-sky-300">
                    {exp.organization}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-400">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
