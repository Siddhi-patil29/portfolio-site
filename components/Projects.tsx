"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Expand,
  FileCode2,
  FolderGit2,
  Info,
  Sparkles,
  X,
} from "lucide-react";
import { portfolio, type FeaturedProject } from "@/data/portfolio";
import ImageLightbox, { type LightboxItem } from "./ImageLightbox";

function SEOCodePreview() {
  return (
    <div className="w-full h-full p-5 flex flex-col justify-between bg-[var(--bg-muted)] text-[var(--text-primary)] font-mono text-xs">
      <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-[var(--accent)]">
          <FileCode2 size={14} /> SEO Content Cluster Architecture
        </span>
        <span>FUTURE_PE_03</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 my-2 font-sans">
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3">
          <p className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            Target Domain
          </p>
          <p className="font-semibold mt-0.5">HVAC&amp;R · Nashik</p>
        </div>
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3">
          <p className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            Workflow
          </p>
          <p className="font-semibold mt-0.5">Keyword Clustering</p>
        </div>
      </div>
      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3 py-2 text-[11px] text-[var(--text-secondary)] truncate">
        prompts/ → local-seo-strategy.md · hvac-blog-clusters.md
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(
    null
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const projectsWithImages = portfolio.featuredProjects.filter((p) =>
    Boolean(p.image)
  );
  const lightboxItems: LightboxItem[] = projectsWithImages.map((p) => ({
    title: p.title,
    subtitle: p.subtitle,
    src: p.image!,
    kind: "image",
    externalUrl: p.liveUrl || p.repoUrl,
  }));

  const openImagePreview = (project: FeaturedProject) => {
    if (!project.image) return;
    const idx = projectsWithImages.findIndex((p) => p.id === project.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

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
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)] mb-2">
            Projects &amp; Technical Implementations
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Real deployed AI platforms, Smart India Hackathon EV concept architecture, HVAC&amp;R systems, and GitHub software repositories.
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
                {/* Project Screenshot / Concept Visual */}
                <div className="relative aspect-[16/10] w-full bg-[var(--bg-muted)] border-b border-[var(--border-hairline)] overflow-hidden group">
                  {project.image ? (
                    <>
                      <Image
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 600px"
                        className="object-cover object-top group-hover:scale-[1.02] transition duration-300"
                      />
                      <button
                        type="button"
                        onClick={() => openImagePreview(project)}
                        aria-label={`Inspect ${project.title} preview`}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/70 text-white text-xs font-medium hover:bg-black/85 transition"
                      >
                        <Expand size={12} /> View Image
                      </button>
                    </>
                  ) : (
                    <SEOCodePreview />
                  )}

                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                    {project.badge}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-xs text-[var(--text-secondary)] font-medium">
                      {project.subtitle}
                    </p>
                    <h3 className="text-xl font-bold text-[var(--text-heading)] mt-0.5">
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
                    View Project <ArrowUpRight size={14} />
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
            <h3 className="text-xl font-bold text-[var(--text-heading)]">
              Additional Engineering, Poster &amp; GitHub Repositories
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition shrink-0"
                      >
                        GitHub <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                  <h4 className="text-base font-bold text-[var(--text-heading)]">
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
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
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
                <h3 className="text-2xl font-bold text-[var(--text-heading)] mt-1">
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

            {selectedProject.image && (
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[var(--border-hairline)]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt || selectedProject.title}
                  fill
                  sizes="640px"
                  className="object-cover object-top"
                />
              </div>
            )}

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

      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
