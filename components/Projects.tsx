"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FolderGit2,
  Info,
  Sparkles,
  X,
} from "lucide-react";
import { portfolio, type FeaturedProject } from "@/data/portfolio";

function ProjectSchematicPreview({ id }: { id: FeaturedProject["id"] }) {
  switch (id) {
    case "solar-ev-station":
      return (
        <svg
          viewBox="0 0 360 150"
          className="w-full h-36 text-[var(--accent)]"
          fill="none"
          stroke="currentColor"
        >
          {/* Tilted solar PV canopy */}
          <path d="M55 36 L225 18 L245 48 L75 66 Z" strokeWidth="1.6" />
          <line x1="110" y1="30" x2="130" y2="60" strokeOpacity="0.45" />
          <line x1="168" y1="24" x2="188" y2="54" strokeOpacity="0.45" />
          {/* Support column */}
          <line x1="145" y1="59" x2="145" y2="128" strokeWidth="1.8" />
          {/* Swapping cabinet & 3 battery modules */}
          <rect x="190" y="64" width="110" height="64" rx="6" strokeWidth="1.6" />
          <rect x="204" y="76" width="24" height="40" rx="3" strokeOpacity="0.8" />
          <rect x="234" y="76" width="24" height="40" rx="3" strokeOpacity="0.8" />
          <rect x="264" y="76" width="24" height="40" rx="3" strokeOpacity="0.8" />
          <line x1="40" y1="128" x2="320" y2="128" strokeOpacity="0.35" />
          <text x="48" y="143" fill="currentColor" stroke="none" fontSize="9" opacity="0.75">
            SOLAR PV + 2W/3W BATTERY SWAPPING ARCHITECTURE
          </text>
        </svg>
      );
    case "engineerready-ai":
      return (
        <svg
          viewBox="0 0 360 150"
          className="w-full h-36 text-[var(--accent)]"
          fill="none"
          stroke="currentColor"
        >
          <rect x="30" y="28" width="84" height="42" rx="6" strokeWidth="1.4" />
          <rect x="138" y="28" width="84" height="42" rx="6" strokeWidth="1.4" />
          <rect x="246" y="28" width="84" height="42" rx="6" strokeWidth="1.4" />
          <line x1="114" y1="49" x2="138" y2="49" strokeWidth="1.4" />
          <line x1="222" y1="49" x2="246" y2="49" strokeWidth="1.4" />
          <rect x="85" y="90" width="190" height="32" rx="6" strokeWidth="1.4" strokeOpacity="0.7" />
          <line x1="180" y1="70" x2="180" y2="90" strokeOpacity="0.6" />
          <text x="42" y="53" fill="currentColor" stroke="none" fontSize="9">
            RESUME AI
          </text>
          <text x="151" y="53" fill="currentColor" stroke="none" fontSize="9">
            MOCK PREP
          </text>
          <text x="257" y="53" fill="currentColor" stroke="none" fontSize="9">
            ROADMAP
          </text>
          <text x="113" y="110" fill="currentColor" stroke="none" fontSize="9" opacity="0.8">
            SUPABASE STUDENT PROFILE ENGINE
          </text>
        </svg>
      );
    case "copycraft-ai":
      return (
        <svg
          viewBox="0 0 360 150"
          className="w-full h-36 text-[var(--accent)]"
          fill="none"
          stroke="currentColor"
        >
          <rect x="36" y="24" width="120" height="92" rx="8" strokeWidth="1.5" />
          <line x1="52" y1="46" x2="136" y2="46" strokeOpacity="0.7" strokeWidth="1.6" />
          <line x1="52" y1="62" x2="120" y2="62" strokeOpacity="0.45" />
          <line x1="52" y1="76" x2="128" y2="76" strokeOpacity="0.45" />
          <path d="M162 70 L204 70" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="210" y="24" width="114" height="92" rx="8" strokeWidth="1.5" />
          <circle cx="267" cy="56" r="16" strokeWidth="1.4" />
          <line x1="230" y1="92" x2="304" y2="92" strokeOpacity="0.6" />
          <text x="225" y="140" fill="currentColor" stroke="none" fontSize="9" opacity="0.75">
            GEMINI AI COPY PIPELINE
          </text>
        </svg>
      );
    case "nashik-climatecare":
    default:
      return (
        <svg
          viewBox="0 0 360 150"
          className="w-full h-36 text-[var(--accent)]"
          fill="none"
          stroke="currentColor"
        >
          {/* HVAC unit */}
          <rect x="40" y="34" width="96" height="80" rx="6" strokeWidth="1.6" />
          <circle cx="80" cy="74" r="24" strokeWidth="1.4" />
          <circle cx="80" cy="74" r="6" strokeWidth="1.2" />
          {/* Airflow lines */}
          <path d="M148 56 Q168 48 188 56" strokeOpacity="0.65" strokeWidth="1.4" />
          <path d="M148 74 Q168 66 188 74" strokeOpacity="0.65" strokeWidth="1.4" />
          <path d="M148 92 Q168 84 188 92" strokeOpacity="0.65" strokeWidth="1.4" />
          {/* SEO cluster bars */}
          <rect x="205" y="34" width="115" height="80" rx="6" strokeWidth="1.4" />
          <rect x="224" y="84" width="14" height="18" strokeWidth="1.3" />
          <rect x="246" y="70" width="14" height="32" strokeWidth="1.3" />
          <rect x="268" y="56" width="14" height="46" strokeWidth="1.3" />
          <rect x="290" y="46" width="14" height="56" strokeWidth="1.3" />
          <text x="58" y="136" fill="currentColor" stroke="none" fontSize="9" opacity="0.75">
            HVAC&amp;R DOMAIN + LOCAL SEO KEYWORD CLUSTERS
          </text>
        </svg>
      );
  }
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(
    null
  );

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 px-4 sm:px-6 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
            03 · Selected Engineering &amp; Software Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-2">
            Projects &amp; Technical Implementations
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Combining mechanical design concepts, EV infrastructure, HVAC&amp;R domain knowledge, and deployed full-stack AI applications.
          </p>
        </motion.div>

        {/* Featured 2-Column Editorial Project Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {portfolio.featuredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="studio-card rounded-3xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Tailored Engineering Schematic Preview */}
                <div className="px-6 pt-5 pb-3 bg-[var(--bg-muted)]/60 bg-engineering-grid border-b border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {project.badge}
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <ProjectSchematicPreview id={project.id} />
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-xs text-[var(--text-secondary)] font-medium">
                      {project.subtitle}
                    </p>
                    <h3 className="text-xl font-bold text-[var(--text-primary)] mt-0.5">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.objective}
                  </p>

                  <div className="text-xs sm:text-sm">
                    <span className="font-semibold text-[var(--text-primary)]">
                      Contribution:{" "}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {project.contribution}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--bg-muted)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Row */}
              <div className="px-6 py-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-2.5">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--btn-primary-bg)] text-white text-xs font-medium hover:opacity-90 transition"
                  >
                    View Live Project <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--btn-primary-bg)] text-white text-xs font-medium hover:opacity-90 transition"
                  >
                    View Project Details <Info size={14} />
                  </button>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
                  >
                    <FolderGit2 size={14} />
                    GitHub
                  </a>
                )}

                {project.liveUrl && (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition ml-auto"
                  >
                    Details
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Hardware & GitHub Repositories */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              Additional Hardware &amp; GitHub Repositories
            </h3>
            <a
              href={portfolio.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
            >
              Browse All Repositories on GitHub <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {portfolio.additionalProjects.map((repo) => (
              <div
                key={repo.title}
                className="studio-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {repo.tag}
                    </span>
                    {repo.repoUrl && (
                      <a
                        href={repo.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition"
                      >
                        GitHub <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                  <h4 className="text-base font-bold text-[var(--text-primary)]">
                    {repo.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {repo.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full text-[11px] bg-[var(--bg-muted)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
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

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full studio-card rounded-3xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {selectedProject.badge}
                </p>
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="p-2 rounded-lg hover:bg-[var(--bg-muted)] transition"
              >
                <X size={18} />
              </button>
            </div>

            <div className="rounded-2xl bg-[var(--bg-muted)]/70 border border-[var(--border-hairline)] p-4">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[var(--text-secondary)] mb-1">
                Objective
              </p>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {selectedProject.objective}
              </p>
            </div>

            {selectedProject.problemStatement && selectedProject.proposedSolution && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[var(--bg-muted)]/70 border border-[var(--border-hairline)] p-4">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[var(--text-secondary)] mb-1">
                    Problem Statement
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                    {selectedProject.problemStatement}
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--bg-muted)]/70 border border-[var(--border-hairline)] p-4">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[var(--text-secondary)] mb-1">
                    Proposed Solution
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                    {selectedProject.proposedSolution}
                  </p>
                </div>
              </div>
            )}

            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-[var(--text-secondary)] mb-2">
                Key Features &amp; Architecture
              </p>
              <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-xl bg-[var(--bg-muted)]/60 border border-[var(--border-hairline)] px-3 py-2 text-[var(--text-primary)]"
                  >
                    <Sparkles size={14} className="text-[var(--accent)] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-sm">
              <p className="text-xs uppercase tracking-wider font-semibold text-[var(--text-secondary)] mb-1">
                My Contribution
              </p>
              <p className="text-[var(--text-primary)]">
                {selectedProject.contribution}
              </p>
            </div>

            {selectedProject.note && (
              <p className="text-xs text-[var(--text-secondary)] italic">
                Note: {selectedProject.note}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-3 border-t border-[var(--border-hairline)]">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--btn-primary-bg)] text-white text-xs font-medium hover:opacity-90 transition"
                >
                  Open Live Project <ArrowUpRight size={14} />
                </a>
              )}
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
                >
                  <FolderGit2 size={14} /> Open GitHub Repository
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
