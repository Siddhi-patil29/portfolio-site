"use client";

import { BatteryCharging, Car, Cog, Compass, Sun, Wind } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const INTEREST_ICONS = [Car, Cog, Compass, Wind, BatteryCharging, Sun];

export default function InterestsSection() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
          <Compass className="w-3.5 h-3.5" />
          <span>Engineering Interests</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text-heading)] tracking-tight">
          Core Mechanical &amp; Technology Focus Areas
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Fields where my undergraduate engineering coursework, student chapter
          work, and practical builds converge.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolio.interests.map((interest, idx) => {
          const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
          return (
            <article
              key={interest.title}
              className="studio-card studio-card-hover rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    {interest.tag}
                  </span>
                </div>

                <h2 className="font-editorial text-xl font-bold text-[var(--text-heading)]">
                  {interest.title}
                </h2>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {interest.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-hairline)]">
                {interest.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
