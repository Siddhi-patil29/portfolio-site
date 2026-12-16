"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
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
            07 · Academic Foundation
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Education
          </h2>
        </motion.div>

        <div className="relative space-y-5 before:hidden sm:before:block before:absolute before:left-5 before:top-4 before:bottom-4 before:w-px before:bg-[var(--border-hairline)]">
          {portfolio.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="sm:pl-14 relative"
            >
              <div className="hidden sm:flex absolute left-2.5 top-6 w-5 h-5 rounded-full bg-[var(--bg-surface)] border-2 border-[var(--accent)] items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              </div>

              <div className="studio-card rounded-2xl p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                    <GraduationCap size={14} /> {edu.period}
                  </span>
                  {edu.score && (
                    <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/25">
                      {edu.score}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium text-[var(--text-primary)]/85">
                  {edu.institution}
                </p>
                {edu.university && (
                  <p className="text-xs text-[var(--text-secondary)]">
                    {edu.university}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  {edu.focus.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full text-xs bg-[var(--bg-muted)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
