"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Maximize2,
} from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";
import ImageLightbox, { LightboxItem } from "./ImageLightbox";

interface ProjectDetailClientProps {
  project: PortfolioProject;
  prevProject?: { slug: string; title: string };
  nextProject?: { slug: string; title: string };
}

export default function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [
            {
              src: project.image,
              caption: project.imageAlt || project.title,
              kind: project.imageKind || ("photo" as const),
            },
          ]
        : [];

  const lightboxItems: LightboxItem[] = gallery.map((item) => ({
    title: project.title,
    subtitle: item.caption,
    src: item.src,
    kind: "image",
  }));

  return (
    <article className="relative z-10 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Back Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-heading)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all projects</span>
          </Link>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            {project.indexLabel} · {project.category}
          </span>
        </div>

        {/* Title & Links */}
        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono uppercase tracking-[0.16em] bg-[var(--accent-soft)] text-[var(--accent)]">
            {project.category}
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[var(--text-heading)] tracking-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {project.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] transition-colors"
              >
                <span>Open Live Project</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:bg-[var(--bg-muted)] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View GitHub Repository</span>
              </a>
            )}
          </div>
        </header>

        {/* Primary Visual Preview (16:9) */}
        {gallery.length > 0 && (
          <div className="space-y-4">
            <div className="studio-card rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                className="relative w-full aspect-video bg-[var(--bg-muted)] block cursor-zoom-in group overflow-hidden"
              >
                <img
                  src={gallery[0].src}
                  alt={gallery[0].caption}
                  className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.01] ${
                    gallery[0].kind === "screenshot"
                      ? "object-contain p-3"
                      : "object-cover object-center"
                  }`}
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 text-white text-xs backdrop-blur-xs">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Full View</span>
                </span>
              </button>
              <p className="px-5 py-3 text-xs text-[var(--text-secondary)] border-t border-[var(--border-hairline)]">
                {gallery[0].caption}
              </p>
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {gallery.slice(1).map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setLightboxIdx(idx + 1)}
                    className="studio-card rounded-xl overflow-hidden text-left group cursor-zoom-in"
                  >
                    <div className="aspect-[4/3] w-full bg-[var(--bg-muted)] overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <p className="p-3 text-xs text-[var(--text-secondary)]">
                      {item.caption}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Structured Engineering Breakdown: Problem -> Objective -> Approach -> Contribution -> Outcome */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="studio-card rounded-2xl p-5 space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
              Problem Statement
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div className="studio-card rounded-2xl p-5 space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
              Objective &amp; Approach
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.objective || project.subtitle}
              {project.approach ? ` — ${project.approach}` : ""}
            </p>
          </div>
          <div className="studio-card rounded-2xl p-5 space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
              My Contribution
            </h2>
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              {project.contribution}
            </p>
          </div>
          <div className="studio-card rounded-2xl p-5 space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
              Outcome
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.outcome}
            </p>
          </div>
        </div>

        {/* Overview & Engineering Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 studio-card rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-[var(--text-heading)]">
              System Overview
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.overview}
            </p>

            <div className="pt-3 border-t border-[var(--border-hairline)]">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] mb-2.5">
                Tools &amp; Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-[var(--bg-muted)] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 studio-card rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-[var(--text-heading)]">
              Key Technical Details
            </h2>
            <ul className="space-y-3">
              {project.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Adjacent project navigation"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--border-hairline)]"
        >
          {prevProject ? (
            <Link
              href={`/work/${prevProject.slug}`}
              className="studio-card studio-card-hover rounded-xl p-4 flex items-center gap-3"
            >
              <ArrowLeft className="w-4 h-4 text-[var(--accent)] shrink-0" />
              <div>
                <p className="text-[11px] font-mono uppercase text-[var(--text-muted)]">
                  Previous Project
                </p>
                <p className="text-sm font-semibold text-[var(--text-heading)]">
                  {prevProject.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/work/${nextProject.slug}`}
              className="studio-card studio-card-hover rounded-xl p-4 flex items-center justify-end gap-3 text-right"
            >
              <div>
                <p className="text-[11px] font-mono uppercase text-[var(--text-muted)]">
                  Next Project
                </p>
                <p className="text-sm font-semibold text-[var(--text-heading)]">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
            </Link>
          )}
        </nav>
      </div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </article>
  );
}
