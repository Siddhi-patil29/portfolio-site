"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Car,
  Cog,
  Cpu,
  DraftingCompass,
  Layers,
  MessageSquareCode,
  Terminal,
  Wind,
} from "lucide-react";
import { portfolio, type SkillSpecimen } from "@/data/portfolio";

function SkillIcon({ id }: { id: SkillSpecimen["id"] }) {
  const cls = "w-5 h-5 text-[var(--accent)]";
  switch (id) {
    case "automotive":
      return <Car className={cls} />;
    case "autocad":
      return <DraftingCompass className={cls} />;
    case "cadcam":
      return <Layers className={cls} />;
    case "c-prog":
      return <Cpu className={cls} />;
    case "python":
      return <Terminal className={cls} />;
    case "genai":
      return <BrainCircuit className={cls} />;
    case "prompt-eng":
      return <MessageSquareCode className={cls} />;
    case "hvacr":
      return <Wind className={cls} />;
    case "mechanical":
    default:
      return <Cog className={cls} />;
  }
}

export default function Skills() {
  const [activeId, setActiveId] = useState<SkillSpecimen["id"]>(
    portfolio.skills[0].id
  );
  const activeSkill =
    portfolio.skills.find((s) => s.id === activeId) ?? portfolio.skills[0];

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 px-4 sm:px-6 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
              02 · Technical Capabilities
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Skills &amp; Engineering Toolkit
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md">
            Select or hover any skill to inspect technical foundations, tools used, and practical engineering applications.
          </p>
        </motion.div>

        {/* Clean 9-Skill Responsive Grid (no proficiency badges) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {portfolio.skills.map((skill, idx) => {
            const isActive = skill.id === activeSkill.id;
            return (
              <motion.button
                key={skill.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.035 }}
                onClick={() => setActiveId(skill.id)}
                onMouseEnter={() => setActiveId(skill.id)}
                className={`text-left rounded-2xl p-5 transition border ${
                  isActive
                    ? "studio-card border-[var(--accent)] ring-1 ring-[var(--accent)]/30"
                    : "studio-card hover:bg-[var(--bg-muted)]/60"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="p-2.5 rounded-xl bg-[var(--bg-muted)] border border-[var(--border-hairline)]">
                    <SkillIcon id={skill.id} />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                    {skill.category}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {skill.name}
                </h3>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Skill Detail Panel */}
        <div className="studio-card rounded-3xl p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-[var(--bg-muted)] border border-[var(--border-hairline)]">
                <SkillIcon id={activeSkill.id} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {activeSkill.name}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {activeSkill.category}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 grid sm:grid-cols-2 gap-4 text-sm">
            <div className="rounded-2xl bg-[var(--bg-muted)]/70 border border-[var(--border-hairline)] p-4">
              <p className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5">
                Core Foundations
              </p>
              <p className="text-[var(--text-primary)] leading-relaxed">
                {activeSkill.learned}
              </p>
            </div>

            <div className="rounded-2xl bg-[var(--bg-muted)]/70 border border-[var(--border-hairline)] p-4">
              <p className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5">
                Practical Application
              </p>
              <p className="text-[var(--text-primary)] leading-relaxed">
                {activeSkill.application}
              </p>
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-medium text-[var(--text-secondary)] mr-1">
                Tools &amp; Foundations:
              </span>
              {activeSkill.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-muted)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
