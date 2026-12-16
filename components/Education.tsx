"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { EducationViewport } from "./three/DynamicViewports";

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 px-6 bg-[#0a0e16] border-t border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-sky-400 font-semibold mb-2">
            07 · Academic Blueprint
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Education &amp; Engineering Milestones
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: Timeline Cards */}
          <div className="lg:col-span-7 space-y-5 relative before:hidden sm:before:block before:absolute before:left-5 before:top-4 before:bottom-4 before:w-px before:bg-slate-800">
            {portfolio.education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="sm:pl-14 relative"
              >
                <div className="hidden sm:flex absolute left-2 top-6 w-6 h-6 rounded-full bg-[#0a0e16] border-2 border-sky-400 items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-sky-400" />
                </div>

                <div className="glass-panel rounded-2xl p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
                      <GraduationCap size={14} /> {edu.period}
                    </span>
                    {edu.score && (
                      <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-sky-500/15 text-sky-300 border border-sky-400/30">
                        {edu.score}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                  <p className="text-sm font-medium text-slate-200">
                    {edu.institution}
                  </p>
                  {edu.university && (
                    <p className="text-xs text-slate-400">{edu.university}</p>
                  )}

                  <div className="flex flex-wrap gap-2 pt-2">
                    {edu.focus.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md text-xs bg-[#0b1018] text-slate-300 border border-slate-800"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: 3D Blueprint Drafting Compass */}
          <div className="lg:col-span-5 h-[340px] sm:h-[400px] rounded-3xl glass-panel overflow-hidden relative">
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#07090d]/85 border border-slate-700/60 text-[11px] uppercase tracking-wider text-sky-300">
              3D Blueprint Drafting Instrument
            </div>
            <EducationViewport />
          </div>
        </div>
      </div>
    </section>
  );
}
