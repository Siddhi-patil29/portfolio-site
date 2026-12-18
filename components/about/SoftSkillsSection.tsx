"use client";

import { HeartHandshake } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function SoftSkillsSection() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
          <HeartHandshake className="w-3.5 h-3.5" />
          <span>Soft Skills &amp; Leadership Traits</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text-heading)] tracking-tight">
          Communication, Coordination &amp; Team Execution
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Developed through student chapter governance (ISHRAE, MESA), SIH team
          leadership, auditorium hosting, and state-level cricket.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {portfolio.softSkillDetails.map((skill, idx) => (
          <article
            key={skill.name}
            className="studio-card studio-card-hover rounded-2xl p-5 flex flex-col justify-between gap-3"
          >
            <div className="space-y-2">
              <span className="text-[11px] font-mono text-[var(--accent)]">
                0{idx + 1}
              </span>
              <h2 className="font-editorial text-lg font-semibold text-[var(--text-heading)]">
                {skill.name}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {skill.context}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
