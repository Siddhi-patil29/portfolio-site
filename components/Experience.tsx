"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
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
            08 · Internships &amp; Technical Development
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Experience &amp; Practice
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {portfolio.experience.map((exp, idx) => (
            <motion.article
              key={exp.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="studio-card rounded-2xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                    <Briefcase size={13} /> {exp.type}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                        exp.status === "Ongoing"
                          ? "bg-emerald-600/10 text-emerald-700 dark:text-emerald-300 border-emerald-600/25"
                          : "bg-[var(--bg-muted)] text-[var(--text-secondary)] border-[var(--border-hairline)]"
                      }`}
                    >
                      {exp.status}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] bg-[var(--bg-muted)] border border-[var(--border-hairline)] text-[var(--text-secondary)]">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {exp.title}
                  </h3>
                  <p className="text-xs font-medium text-[var(--accent)] mt-0.5">
                    {exp.organization}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="list-disc list-inside space-y-1.5 text-xs text-[var(--text-secondary)] pt-1">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
