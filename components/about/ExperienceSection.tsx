"use client";

import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Experience Timeline</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text-heading)] tracking-tight">
          Internships &amp; Industry Exposure
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Chronological record clearly distinguishing ongoing roles from
          completed internships.
        </p>
      </div>

      <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-5 before:top-3 before:bottom-3 before:w-px before:bg-[var(--border-hairline)]">
        {portfolio.experience.map((exp) => {
          const isOngoing = exp.status === "Ongoing";
          return (
            <article
              key={`${exp.organization}-${exp.title}`}
              className="md:pl-14 relative"
            >
              <span
                aria-hidden="true"
                className={`hidden md:flex absolute left-3 top-6 w-4 h-4 rounded-full border-2 ${
                  isOngoing
                    ? "bg-[var(--accent)] border-[var(--bg-page)]"
                    : "bg-[var(--bg-surface)] border-[var(--border-strong)]"
                }`}
              />

              <div className="studio-card studio-card-hover rounded-2xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <h2 className="font-editorial text-xl font-semibold text-[var(--text-heading)]">
                      {exp.title}
                    </h2>
                    <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] mt-0.5">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{exp.organization}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono ${
                        isOngoing
                          ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {isOngoing ? (
                        <Clock className="w-3 h-3" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3" />
                      )}
                      <span>{exp.status}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)]">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                <p className="text-xs font-mono text-[var(--text-muted)]">
                  {exp.type}
                </p>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-[var(--border-hairline)]">
                  {exp.points.map((point) => (
                    <li
                      key={point}
                      className="text-xs sm:text-sm text-[var(--text-primary)] flex items-start gap-2"
                    >
                      <span className="text-[var(--accent)] mt-1">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
