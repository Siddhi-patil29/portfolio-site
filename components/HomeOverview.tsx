"use client";

import Link from "next/link";
import { ArrowRight, Award, Compass, FolderKanban, GraduationCap, Mail, Trophy, Wrench } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const ROUTE_DIRECTORY = [
  {
    href: "/about",
    title: "About Overview",
    description:
      "Academic profile (9.05 CGPA at KBTCOE), background, and engineering perspective.",
    icon: GraduationCap,
  },
  {
    href: "/about/skills",
    title: "Technical Skills",
    description:
      "Interactive toolkit spanning Mechanical Design, AutoCAD, MATLAB, Python & HVAC&R.",
    icon: Wrench,
  },
  {
    href: "/co-curricular",
    title: "Co-curricular & Leadership",
    description:
      "ISHRAE President-Elect, MESA Secretary, SIH 2026 Team Sustainable, and industrial visits.",
    icon: Compass,
  },
  {
    href: "/extra-curricular",
    title: "Extra-curricular & Sports",
    description:
      "U-19 State Cricket Runner-Up (2nd Place), DSO Captain, and marathon representation.",
    icon: Trophy,
  },
  {
    href: "/certifications",
    title: "Certifications",
    description:
      "Verified certificate scans across Mechanical, CAD, Renewable Energy, Python & AI.",
    icon: Award,
  },
  {
    href: "/contact",
    title: "Contact",
    description:
      "Direct email delivery, LinkedIn, GitHub, and curriculum vitae download.",
    icon: Mail,
  },
];

export default function HomeOverview() {
  const featured = portfolio.projects.filter((p) => p.featuredOnHome);

  return (
    <div className="relative z-10 pb-24 space-y-20">
      {/* Featured Engineering & Tech Previews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
              <FolderKanban className="w-3.5 h-3.5" />
              <span>Selected Work</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-heading)] tracking-tight">
              Featured Engineering &amp; Software Builds
            </h2>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-heading)] hover:text-[var(--accent)] transition-colors shrink-0"
          >
            <span>View all {portfolio.projects.length} projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="studio-card studio-card-hover rounded-2xl overflow-hidden flex flex-col group"
            >
              <div className="aspect-video w-full bg-[var(--bg-muted)] border-b border-[var(--border-hairline)] overflow-hidden relative flex items-center justify-center">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.02] ${
                      project.imageKind === "screenshot"
                        ? "object-contain p-2"
                        : "object-cover object-center"
                    }`}
                    loading="lazy"
                  />
                ) : (
                  <div className="p-6 text-center space-y-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {project.category}
                    </span>
                    <p className="font-editorial text-lg font-semibold text-[var(--text-heading)]">
                      {project.title}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Click to inspect system architecture &amp; contribution
                    </p>
                  </div>
                )}
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--text-muted)]">
                      {project.indexLabel}
                    </span>
                  </div>
                  <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2">
                    {project.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--border-hairline)]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-heading)] group-hover:text-[var(--accent)]">
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Portfolio Navigation Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--text-muted)] mb-1.5">
            Portfolio Sections
          </p>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
            Explore Dedicated Pages
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ROUTE_DIRECTORY.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="studio-card studio-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-3">
                  <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-heading)] group-hover:text-[var(--accent)]">
                  <span>Open page</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
