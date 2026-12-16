"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Expand,
  Eye,
  FileCode2,
  FolderGit2,
  Info,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { portfolio, type FeaturedProject } from "@/data/portfolio";
import ImageLightbox, { type LightboxItem } from "./ImageLightbox";

function TechnicalProjectPreview({
  kind,
}: {
  kind: NonNullable<FeaturedProject["previewKind"]>;
}) {
  if (kind === "seo") {
    return (
      <div className="w-full h-full p-6 flex flex-col justify-between bg-[var(--bg-muted)] text-[var(--text-primary)] font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-[var(--accent)]">
            <FileCode2 size={14} /> SEO Content Cluster Architecture
          </span>
          <span>FUTURE_PE_03</span>
        </div>
        <div className="grid grid-cols-2 gap-3 my-2 font-sans">
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3.5">
            <p className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
              Target Domain
            </p>
            <p className="font-semibold mt-1">HVAC&amp;R · Nashik</p>
          </div>
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3.5">
            <p className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
              Workflow
            </p>
            <p className="font-semibold mt-1">Keyword Clustering</p>
          </div>
        </div>
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3.5 py-2.5 text-[11px] text-[var(--text-secondary)] truncate">
          prompts/ → local-seo-strategy.md · hvac-blog-clusters.md
        </div>
      </div>
    );
  }

  if (kind === "ugc") {
    return (
      <div className="w-full h-full p-6 flex flex-col justify-between bg-[var(--bg-muted)] text-[var(--text-primary)] font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-[var(--accent)]">
            <Video size={14} /> UGC AdCraft AI Pipeline
          </span>
          <span>FUTURE_PE_02</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-2 font-sans">
          {["Hooks & Script", "Synthesia AI", "IG & CTAs"].map((step, i) => (
            <div
              key={step}
              className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3"
            >
              <p className="text-[10px] font-mono text-[var(--accent)]">
                0{i + 1}
              </p>
              <p className="font-semibold text-xs mt-1">{step}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3.5 py-2.5 text-[11px] text-[var(--text-secondary)] truncate">
          Product Campaign · boAt Airdopes 141 Gen 2
        </div>
      </div>
    );
  }

  if (kind === "vision") {
    return (
      <div className="w-full h-full p-6 flex flex-col justify-between bg-[var(--bg-muted)] text-[var(--text-primary)] font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-[var(--accent)]">
            <Eye size={14} /> Computer Vision Landmark Pipeline
          </span>
          <span>OpenCV + MediaPipe</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-2 font-sans">
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3">
            <p className="text-[10px] uppercase text-[var(--text-secondary)]">
              Right Hand
            </p>
            <p className="font-semibold text-xs mt-1">Brightness</p>
          </div>
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3">
            <p className="text-[10px] uppercase text-[var(--text-secondary)]">
              Left Hand
            </p>
            <p className="font-semibold text-xs mt-1">OS Cursor</p>
          </div>
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3">
            <p className="text-[10px] uppercase text-[var(--text-secondary)]">
              Eye Blink
            </p>
            <p className="font-semibold text-xs mt-1">Zoom Toggle</p>
          </div>
        </div>
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3.5 py-2.5 text-[11px] text-[var(--text-secondary)] truncate">
          21 Hand Landmarks + FaceMesh EAR → PyAutoGUI Control
        </div>
      </div>
    );
  }

  if (kind === "arduino") {
    return (
      <div className="w-full h-full p-6 flex flex-col justify-between bg-[var(--bg-muted)] text-[var(--text-primary)] font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-[var(--accent)]">
            <Cpu size={14} /> Embedded Mechatronics Loop
          </span>
          <span>Arduino C++</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-2 font-sans">
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3">
            <p className="text-[10px] uppercase text-[var(--text-secondary)]">
              Input
            </p>
            <p className="font-semibold text-xs mt-1">Rain Sensor</p>
          </div>
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3">
            <p className="text-[10px] uppercase text-[var(--text-secondary)]">
              Controller
            </p>
            <p className="font-semibold text-xs mt-1">MCU Logic</p>
          </div>
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3">
            <p className="text-[10px] uppercase text-[var(--text-secondary)]">
              Actuation
            </p>
            <p className="font-semibold text-xs mt-1">Linear Drive</p>
          </div>
        </div>
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3.5 py-2.5 text-[11px] text-[var(--text-secondary)] truncate">
          if (rainDetected) → retractRackToShelter();
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full p-6 flex flex-col justify-between bg-[var(--bg-muted)] text-[var(--text-primary)] font-mono text-xs">
      <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-[var(--accent)]">
          <Activity size={14} /> 12-Month Load &amp; Solar Analytics
        </span>
        <span>Energy-Guard</span>
      </div>
      <div className="grid grid-cols-2 gap-3 my-2 font-sans">
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3.5">
          <p className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            Diagnostics
          </p>
          <p className="font-semibold mt-1">Idle Baseload &amp; Wastage</p>
        </div>
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3.5">
          <p className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            Recommendation
          </p>
          <p className="font-semibold mt-1">Rooftop Solar Advisory</p>
        </div>
      </div>
      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3.5 py-2.5 text-[11px] text-[var(--text-secondary)] truncate">
        12-Month kWh Profiling · Wastage Detection · Solar ROI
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
      className="py-20 sm:py-28 px-4 sm:px-6 border-t border-[var(--border-hairline)]"
    >
      <div id="work" className="scroll-mt-24" />
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Sarthak-inspired Editorial Header updated for Mechanical Engineering */}
        <motion.div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)]">
              03 · Selected Engineering &amp; AI Work
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-heading)] leading-[1.08]">
              Engineering ideas into real-world work.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
            Deployed AI platforms, Smart India Hackathon EV station architecture, computer vision, Arduino automation, and HVAC&amp;R systems.
          </p>
        </motion.div>

        {/* Editorial Numbered Rows + Balanced Preview Frames */}
        <div className="divide-y divide-[var(--border-hairline)]">
          {portfolio.featuredProjects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            const actionHref = project.liveUrl || project.repoUrl;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx * 0.04, 0.16) }}
                className="py-12 first:pt-2 last:pb-4 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Preview Column */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="studio-card rounded-3xl overflow-hidden relative aspect-[16/10] w-full group">
                    {project.image ? (
                      <>
                        <Image
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 620px"
                          className="object-cover object-top group-hover:scale-[1.02] transition duration-500"
                        />
                        <button
                          type="button"
                          onClick={() => openImagePreview(project)}
                          aria-label={`Inspect ${project.title} preview`}
                          className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 text-white text-xs font-medium backdrop-blur-sm hover:bg-black/85 transition"
                        >
                          <Expand size={12} /> View Image
                        </button>
                      </>
                    ) : (
                      <TechnicalProjectPreview
                        kind={project.previewKind ?? "seo"}
                      />
                    )}

                    {/* Signature Circular Corner Action Button */}
                    {actionHref ? (
                      <a
                        href={actionHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title}`}
                        className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-[var(--btn-primary-bg)] text-white flex items-center justify-center shadow-md hover:scale-105 transition"
                      >
                        <ArrowUpRight size={18} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Open ${project.title} details`}
                        className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-[var(--btn-primary-bg)] text-white flex items-center justify-center shadow-md hover:scale-105 transition"
                      >
                        <ArrowUpRight size={18} />
                      </button>
                    )}

                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[var(--bg-surface)]/90 border border-[var(--border-hairline)] text-[var(--text-primary)] text-[10px] font-mono uppercase tracking-wider backdrop-blur-sm">
                      {project.badge}
                    </span>
                  </div>
                </div>

                {/* Editorial Spec Column */}
                <div
                  className={`lg:col-span-6 space-y-4 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
                    <span className="font-bold">{project.indexLabel}</span>
                    <span className="text-[var(--text-secondary)]">
                      {project.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-heading)] tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2.5 text-sm leading-relaxed">
                    <p className="text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--text-primary)]">
                        Problem:{" "}
                      </span>
                      {project.problemStatement}
                    </p>
                    <p className="text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--text-primary)]">
                        Contribution:{" "}
                      </span>
                      {project.contribution}
                    </p>
                    <p className="text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--text-primary)]">
                        Key Learning:{" "}
                      </span>
                      {project.keyLearning}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--bg-muted)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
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
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
                      >
                        Architecture Details
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Supplementary Engineering Research / Competition Poster */}
        {portfolio.additionalProjects.length > 0 && (
          <div className="pt-4 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-[var(--text-heading)]">
                Technical Presentations &amp; Repositories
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

            <div className="grid gap-4">
              {portfolio.additionalProjects.map((repo) => (
                <div
                  key={repo.title}
                  className="studio-card rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
                      {repo.tag}
                    </span>
                    <h4 className="text-lg font-bold text-[var(--text-heading)]">
                      {repo.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
                      {repo.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    {repo.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full text-xs bg-[var(--bg-muted)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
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
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                  {selectedProject.indexLabel} · {selectedProject.badge}
                </p>
                <h3 className="font-editorial text-2xl font-bold text-[var(--text-heading)] mt-1">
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
                  Key Learning
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                  {selectedProject.keyLearning}
                </p>
              </div>
            </div>

            {selectedProject.proposedSolution && (
              <div className="rounded-2xl bg-[var(--bg-muted)]/70 border border-[var(--border-hairline)] p-4">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[var(--text-secondary)] mb-1">
                  Proposed Engineering Solution
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                  {selectedProject.proposedSolution}
                </p>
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
