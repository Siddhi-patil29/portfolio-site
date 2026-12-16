"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Layers, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ProjectViewport } from "./three/DynamicViewports";

export default function Projects() {
  const [activeProjectId, setActiveProjectId] = useState(
    portfolio.featuredProjects[0].id
  );
  const activeProject =
    portfolio.featuredProjects.find((p) => p.id === activeProjectId) ??
    portfolio.featuredProjects[0];

  return (
    <section
      id="projects"
      className="py-24 px-6 bg-[#0a0e16] border-t border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-sky-400 font-semibold mb-2">
            03 · 3D Engineering Showcase
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Featured 3D Engineering &amp; AI Projects
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            Each featured project runs its own interactive 3D environment alongside verified objectives, system design details, GitHub repositories, and live deployments.
          </p>
        </motion.div>

        {/* Project Switcher Tabs */}
        <div className="flex flex-wrap gap-3">
          {portfolio.featuredProjects.map((project, index) => {
            const selected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProjectId(project.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition border ${
                  selected
                    ? "bg-sky-500 text-slate-950 border-sky-400 font-semibold shadow-lg shadow-sky-500/20"
                    : "bg-[#111620] text-slate-300 border-slate-800 hover:border-slate-600"
                }`}
              >
                0{index + 1} · {project.title}
              </button>
            );
          })}
        </div>

        {/* Active 3D Project Showcase Panel */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch glass-panel rounded-3xl overflow-hidden">
          <div className="lg:col-span-6 h-[340px] sm:h-[420px] lg:h-auto min-h-[380px] relative border-b lg:border-b-0 lg:border-r border-slate-800/80">
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#07090d]/85 border border-slate-700/60 text-[11px] uppercase tracking-wider text-sky-300">
              {activeProject.badge}
            </div>
            <ProjectViewport projectId={activeProject.id} />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-sky-400 font-medium">
                  {activeProject.subtitle}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  {activeProject.title}
                </h3>
              </div>

              <div className="rounded-xl bg-[#0b1018] border border-slate-800 p-4">
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                  Objective
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {activeProject.objective}
                </p>
              </div>

              {activeProject.problemStatement && activeProject.proposedSolution && (
                <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-xl bg-[#0b1018] border border-slate-800 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                      Problem Statement
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      {activeProject.problemStatement}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#0b1018] border border-slate-800 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                      Proposed Solution
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      {activeProject.proposedSolution}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">
                  Key Components &amp; Features
                </p>
                <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-lg bg-[#0b1018]/70 px-3 py-2 border border-slate-800/80"
                    >
                      <Sparkles size={14} className="text-sky-400 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-sm">
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                  My Contribution
                </p>
                <p className="text-slate-300">{activeProject.contribution}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-sky-500/10 text-sky-200 border border-sky-400/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {activeProject.note && (
                <p className="text-xs text-slate-400 italic">
                  Note: {activeProject.note}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-800">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-500 text-slate-950 text-sm font-semibold hover:bg-sky-400 transition"
                >
                  View Project <ArrowUpRight size={16} />
                </a>
              )}
              {activeProject.repoUrl && (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-700 text-slate-100 text-sm font-medium hover:border-sky-400/50 hover:bg-slate-800/70 transition"
                >
                  <FolderGit2 size={16} className="text-sky-400" />
                  GitHub Repository
                </a>
              )}
            </div>
          </div>
        </div>

        {/* All 4 Featured Projects Quick Overview Cards (clickable + direct links) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolio.featuredProjects.map((project, index) => {
            const selected = project.id === activeProject.id;
            return (
              <div
                key={project.id}
                onClick={() => setActiveProjectId(project.id)}
                className={`rounded-2xl p-4 border transition cursor-pointer flex flex-col justify-between ${
                  selected
                    ? "bg-[#141c2b] border-sky-400/60 shadow-lg shadow-sky-500/10"
                    : "bg-[#111620]/80 border-slate-800 hover:border-slate-600"
                }`}
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-sky-400 font-semibold">
                    0{index + 1} · {project.badge}
                  </span>
                  <h4 className="text-sm font-bold text-white">{project.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {project.subtitle}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 mt-3 pt-2.5 border-t border-slate-800/80 text-xs">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-sky-300 font-medium hover:underline"
                    >
                      Live <ArrowUpRight size={12} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-white hover:underline"
                    >
                      GitHub <ArrowUpRight size={12} />
                    </a>
                  )}
                  {!project.liveUrl && !project.repoUrl && (
                    <span className="text-slate-500">3D Concept Showcase</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Verified Additional Hardware & GitHub Repositories Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Layers size={20} className="text-sky-400" />
              Additional Hardware &amp; GitHub Repositories
            </h3>
            <a
              href={portfolio.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm text-sky-300 hover:underline inline-flex items-center gap-1"
            >
              All GitHub Repos <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {portfolio.additionalProjects.map((repo) => (
              <div
                key={repo.title}
                className="rounded-2xl bg-[#111620]/85 border border-slate-800 hover:border-sky-500/40 p-6 flex flex-col justify-between transition"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                      {repo.tag}
                    </span>
                    {repo.repoUrl && (
                      <a
                        href={repo.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-200 hover:text-sky-300 transition"
                      >
                        View project <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-white">{repo.title}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-800/80">
                  {repo.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded text-xs bg-slate-800/80 text-slate-300 border border-slate-700/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
