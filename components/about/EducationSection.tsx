"use client";

import { GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function EducationSection() {
  const [primary, ...secondary] = portfolio.education;

  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Education</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text-heading)] tracking-tight">
          Academic Qualifications &amp; Performance
        </h1>
      </div>

      {/* Prominent Undergraduate Card */}
      {primary && (
        <div className="studio-card rounded-2xl p-6 sm:p-8 space-y-5 border-l-4 border-l-[var(--accent)]">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
                Current Undergraduate Degree
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-heading)]">
                {primary.degree}
              </h2>
              <p className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
                {primary.institution}
              </p>
              {primary.university && (
                <p className="text-xs text-[var(--text-muted)]">
                  {primary.university}
                </p>
              )}
            </div>

            <div className="text-left sm:text-right space-y-1.5 shrink-0">
              {primary.score && (
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                  {primary.score}
                </span>
              )}
              <p className="text-xs font-mono text-[var(--text-muted)]">
                {primary.period}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--border-hairline)]">
            {primary.focus.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-full text-xs font-mono bg-[var(--bg-muted)] text-[var(--text-secondary)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Concise Secondary HSC / SSC Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {secondary.map((edu) => (
          <div
            key={edu.degree + edu.period}
            className="studio-card rounded-2xl p-5 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-editorial text-base font-semibold text-[var(--text-heading)]">
                  {edu.degree}
                </h3>
                <p className="text-xs font-medium text-[var(--accent)] mt-0.5">
                  {edu.institution}
                </p>
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                {edu.period}
              </span>
            </div>
            {edu.university && (
              <p className="text-[11px] text-[var(--text-muted)]">
                {edu.university}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {edu.focus.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
