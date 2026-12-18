"use client";

import { useState } from "react";
import { Code2, Cog, Compass, Wind, Wrench } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const CATEGORY_ICON_MAP = {
  mechanical: Cog,
  "cad-tools": Compass,
  programming: Code2,
  "hvac-sustainability": Wind,
} as const;

const LEVEL_WIDTH = {
  "Working Knowledge": "w-3/4",
  Familiar: "w-3/5",
  Learning: "w-2/5",
} as const;

function SkillLogoBadge({ name }: { name: string }) {
  const key = name.toLowerCase();

  if (key.includes("python")) {
    return (
      <span
        aria-hidden="true"
        className="w-6 h-6 rounded-md bg-[#3776AB]/12 text-[#3776AB] flex items-center justify-center shrink-0 text-[10px] font-mono font-bold"
      >
        Py
      </span>
    );
  }
  if (key.includes("c / c++")) {
    return (
      <span
        aria-hidden="true"
        className="w-6 h-6 rounded-md bg-[#00599C]/12 text-[#00599C] dark:text-[#60a5fa] flex items-center justify-center shrink-0 text-[10px] font-mono font-bold"
      >
        C++
      </span>
    );
  }
  if (key.includes("autocad")) {
    return (
      <span
        aria-hidden="true"
        className="w-6 h-6 rounded-md bg-[#E51937]/12 text-[#E51937] flex items-center justify-center shrink-0 text-[10px] font-mono font-bold"
      >
        CAD
      </span>
    );
  }
  if (key.includes("matlab")) {
    return (
      <span
        aria-hidden="true"
        className="w-6 h-6 rounded-md bg-[#E16737]/12 text-[#E16737] flex items-center justify-center shrink-0 text-[9px] font-mono font-bold"
      >
        MAT
      </span>
    );
  }
  if (key.includes("next.js")) {
    return (
      <span
        aria-hidden="true"
        className="w-6 h-6 rounded-md bg-slate-900/10 dark:bg-white/15 text-[var(--text-heading)] flex items-center justify-center shrink-0 text-[10px] font-mono font-bold"
      >
        TS
      </span>
    );
  }
  if (key.includes("arduino")) {
    return (
      <span
        aria-hidden="true"
        className="w-6 h-6 rounded-md bg-[#00979D]/14 text-[#00979D] flex items-center justify-center shrink-0 text-[10px] font-mono font-bold"
      >
        ∞
      </span>
    );
  }
  if (key.includes("opencv")) {
    return (
      <span
        aria-hidden="true"
        className="w-6 h-6 rounded-md bg-[#5C3EE8]/12 text-[#5C3EE8] dark:text-[#a78bfa] flex items-center justify-center shrink-0 text-[10px] font-mono font-bold"
      >
        CV
      </span>
    );
  }
  if (key.includes("generative")) {
    return (
      <span
        aria-hidden="true"
        className="w-6 h-6 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0 text-[10px] font-mono font-bold"
      >
        AI
      </span>
    );
  }
  if (key.includes("solar")) {
    return (
      <span
        aria-hidden="true"
        className="w-6 h-6 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 text-[10px] font-mono font-bold"
      >
        PV
      </span>
    );
  }
  if (key.includes("ev ")) {
    return (
      <span
        aria-hidden="true"
        className="w-6 h-6 rounded-md bg-emerald-500/14 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 text-[10px] font-mono font-bold"
      >
        EV
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="w-6 h-6 rounded-md bg-[var(--bg-muted)] text-[var(--text-secondary)] flex items-center justify-center shrink-0 text-[10px] font-mono font-bold"
    >
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
}

export default function TechnicalSkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState<string>("all");

  const visibleGroups =
    selectedGroup === "all"
      ? portfolio.skillGroups
      : portfolio.skillGroups.filter((g) => g.id === selectedGroup);

  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
          <Wrench className="w-3.5 h-3.5" />
          <span>Technical Skills</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text-heading)] tracking-tight">
          Engineering, CAD, Software &amp; Sustainability Toolkit
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Interactive domain breakdown using honest learning and practical
          application labels.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedGroup("all")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
            selectedGroup === "all"
              ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent shadow-xs"
              : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-heading)]"
          }`}
        >
          All Domains
        </button>

        {portfolio.skillGroups.map((group) => {
          const active = selectedGroup === group.id;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroup(group.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent shadow-xs"
                  : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-heading)]"
              }`}
            >
              {group.category}
            </button>
          );
        })}
      </div>

      {/* Skill Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleGroups.map((group) => {
          const Icon =
            CATEGORY_ICON_MAP[group.id as keyof typeof CATEGORY_ICON_MAP] ||
            Wrench;
          return (
            <div
              key={group.id}
              className="studio-card studio-card-hover rounded-2xl p-6 space-y-5"
            >
              <div className="flex items-center gap-3 pb-3.5 border-b border-[var(--border-hairline)]">
                <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <h2 className="font-editorial text-lg font-semibold text-[var(--text-heading)]">
                  {group.category}
                </h2>
              </div>

              <div className="space-y-4">
                {group.items.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <SkillLogoBadge name={skill.name} />
                        <span className="text-sm font-semibold text-[var(--text-heading)] truncate">
                          {skill.name}
                        </span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
                        {skill.status}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[var(--bg-muted)] overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-[var(--accent)]/75 ${LEVEL_WIDTH[skill.status]}`}
                      />
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {skill.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
