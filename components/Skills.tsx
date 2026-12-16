"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Wrench } from "lucide-react";
import { portfolio, type SkillLevel } from "@/data/portfolio";
import { SkillViewport } from "./three/DynamicViewports";

const levelStyle: Record<SkillLevel, string> = {
  Beginner: "bg-slate-800 text-slate-300 border-slate-600/50",
  Learning: "bg-sky-500/15 text-sky-300 border-sky-400/35",
  Experienced: "bg-emerald-500/15 text-emerald-300 border-emerald-400/35",
};

export default function Skills() {
  const [selectedId, setSelectedId] = useState(portfolio.skills[0].id);
  const activeSkill =
    portfolio.skills.find((s) => s.id === selectedId) ?? portfolio.skills[0];

  return (
    <section
      id="skills"
      className="py-24 px-6 bg-[#07090d] bg-blueprint-grid border-t border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-sky-400 font-semibold mb-2">
              02 · 3D Engineering Workshop
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Technical Skills &amp; Workshop Specimens
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Hover or select any skill module to inspect its dedicated 3D specimen, current proficiency level, tools, and practical application.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Skill Selector Cards */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {portfolio.skills.map((skill) => {
              const isActive = skill.id === activeSkill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedId(skill.id)}
                  onMouseEnter={() => setSelectedId(skill.id)}
                  className={`text-left rounded-2xl p-4 transition border ${
                    isActive
                      ? "bg-[#141c2b] border-sky-400/60 shadow-lg shadow-sky-500/10"
                      : "bg-[#0e131d]/85 border-slate-800 hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-400">
                        {skill.category}
                      </p>
                      <h3 className="text-base font-semibold text-white">
                        {skill.name}
                      </h3>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 text-[11px] font-medium rounded-full border ${
                        levelStyle[skill.level]
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: 3D Specimen Viewport + Live Telemetry Details */}
          <div className="lg:col-span-7 glass-panel rounded-3xl overflow-hidden">
            <div className="h-[320px] sm:h-[380px] relative border-b border-slate-800/80">
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-[#07090d]/85 border border-slate-700/60 text-xs text-slate-200">
                <Wrench size={13} className="text-sky-400" />
                <span>{activeSkill.name} · 3D Specimen</span>
              </div>
              <SkillViewport activeSkillId={activeSkill.id} />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {activeSkill.name}
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-sky-400 mt-0.5">
                    {activeSkill.category}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full border ${
                    levelStyle[activeSkill.level]
                  }`}
                >
                  Honest Level: {activeSkill.level}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl bg-[#0b1018] border border-slate-800 p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-400 mb-1.5">
                    What I Have Learned
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    {activeSkill.learned}
                  </p>
                </div>

                <div className="rounded-xl bg-[#0b1018] border border-slate-800 p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-400 mb-1.5">
                    Practical Application
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    {activeSkill.application}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">
                  Relevant Tools &amp; Foundations
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeSkill.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800/90 text-slate-200 border border-slate-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
