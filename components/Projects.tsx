"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FolderKanban,
  Github,
  Maximize2,
} from "lucide-react";
import { portfolio, type PortfolioProject } from "@/data/portfolio";
import ImageLightbox, { LightboxItem } from "./ImageLightbox";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(portfolio.projects.map((p) => p.category))
    );
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return portfolio.projects;
    return portfolio.projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const openProjectImage = (project: PortfolioProject) => {
    if (project.gallery && project.gallery.length > 0) {
      setLightboxItems(
        project.gallery.map((g) => ({
          title: project.title,
          subtitle: g.caption,
          src: g.src,
          kind: "image",
        }))
      );
      setLightboxIdx(0);
    } else if (project.image) {
      setLightboxItems([
        {
          title: project.title,
          subtitle: project.imageAlt || project.subtitle,
          src: project.image,
          kind: "image",
        },
      ]);
      setLightboxIdx(0);
    }
  };

  return (
    <section className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <div className="block" />
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
            <FolderKanban className="w-3.5 h-3.5" />
            <span>Engineering &amp; Technical Work</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[var(--text-heading)] tracking-tight">
            Projects &amp; Technical Builds
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Spanning renewable EV infrastructure, Arduino hardware prototyping,
            HVAC&amp;R technical design, computer vision, and full-stack AI tools.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                  active
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent shadow-xs"
                    : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-heading)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Visual Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="studio-card studio-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* 16:9 Media Container */}
                <div className="aspect-video w-full bg-[var(--bg-muted)] border-b border-[var(--border-hairline)] relative overflow-hidden flex items-center justify-center group">
                  {project.image ? (
                    <>
                      <button
                        type="button"
                        onClick={() => openProjectImage(project)}
                        aria-label={`Inspect preview of ${project.title}`}
                        className="w-full h-full cursor-zoom-in block"
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.02] ${
                            project.imageKind === "screenshot"
                              ? "object-contain p-2.5"
                              : "object-cover object-center"
                          }`}
                          loading="lazy"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => openProjectImage(project)}
                        aria-label={`Open full preview of ${project.title}`}
                        className="absolute bottom-3 right-3 p-2 rounded-full bg-black/65 text-white hover:bg-black/80 backdrop-blur-xs transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : (
                    <div className="p-6 sm:p-8 text-center space-y-2 max-w-md">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-[0.16em] bg-[var(--accent-soft)] text-[var(--accent)]">
                        {project.category}
                      </span>
                      <p className="font-editorial text-lg font-semibold text-[var(--text-heading)]">
                        {project.title}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Technical case study documented below — open details for
                        architecture, role, and technologies.
                      </p>
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--text-muted)]">
                      {project.indexLabel}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-editorial text-xl font-bold text-[var(--text-heading)]">
                      <Link
                        href={`/work/${project.slug}`}
                        className="hover:text-[var(--accent)] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <dl className="space-y-2.5 text-xs sm:text-sm pt-2 border-t border-[var(--border-hairline)]">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Problem
                      </dt>
                      <dd className="text-[var(--text-secondary)] leading-relaxed">
                        {project.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        My Contribution
                      </dt>
                      <dd className="text-[var(--text-primary)] leading-relaxed">
                        {project.contribution}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Outcome
                      </dt>
                      <dd className="text-[var(--text-secondary)] leading-relaxed">
                        {project.outcome}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="px-6 pb-6 pt-3 border-t border-[var(--border-hairline)] space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] transition-colors"
                  >
                    <span>View details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:bg-[var(--bg-muted)] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-heading)] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
}
