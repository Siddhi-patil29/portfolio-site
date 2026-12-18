"use client";

import { useState } from "react";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  Maximize2,
  UserCheck,
  Wrench,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox, { LightboxItem } from "./ImageLightbox";

export default function About() {
  const [photoIdx, setPhotoIdx] = useState<number | null>(null);

  const portraitItems: LightboxItem[] = [
    {
      title: portfolio.profile.name,
      subtitle: `${portfolio.profile.title} · ${portfolio.profile.leadershipRole}`,
      src: portfolio.profile.profileImage,
      kind: "image",
    },
  ];

  return (
    <section className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Page Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
            <UserCheck className="w-3.5 h-3.5" />
            <span>About &amp; Engineering Profile</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[var(--text-heading)] tracking-tight">
            {portfolio.profile.name}
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {portfolio.profile.title} · {portfolio.profile.leadershipRole}
          </p>
        </div>

        {/* Section A & B: Formal Portrait (4:5) + Academic Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Formal Portrait Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="studio-card rounded-2xl overflow-hidden group">
              <button
                type="button"
                onClick={() => setPhotoIdx(0)}
                aria-label="Inspect full-size portrait photograph"
                className="relative w-full aspect-[4/5] bg-[var(--bg-muted)] overflow-hidden block cursor-zoom-in"
              >
                <img
                  src={portfolio.profile.profileImage}
                  alt={`${portfolio.profile.name} — Formal Portrait`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end justify-between text-white">
                  <div className="text-left">
                    <p className="text-xs font-semibold">
                      {portfolio.profile.name}
                    </p>
                    <p className="text-[11px] text-white/80">
                      KBTCOE, Nashik · B.Tech Mechanical
                    </p>
                  </div>
                  <span className="p-1.5 rounded-full bg-white/15 backdrop-blur-sm">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            </div>

            {/* Academic Profile Card */}
            <div className="studio-card rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
                  <GraduationCap className="w-4 h-4" />
                  <span>Academic Profile</span>
                </div>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  {portfolio.about.academic.duration}
                </span>
              </div>

              <div className="space-y-1">
                <p className="font-editorial text-base font-semibold text-[var(--text-heading)]">
                  {portfolio.about.academic.degree}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {portfolio.about.academic.college}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {portfolio.about.academic.university}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-[var(--border-hairline)]">
                <div className="p-2.5 rounded-xl bg-[var(--bg-muted)]">
                  <p className="font-editorial text-lg font-bold text-[var(--text-heading)]">
                    {portfolio.about.academic.cgpa}
                  </p>
                  <p className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                    First-Year CGPA
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--bg-muted)]">
                  <p className="font-editorial text-lg font-bold text-[var(--text-heading)]">
                    {portfolio.about.academic.sem1}
                  </p>
                  <p className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                    Sem I SGPA
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--bg-muted)]">
                  <p className="font-editorial text-lg font-bold text-[var(--text-heading)]">
                    {portfolio.about.academic.sem2}
                  </p>
                  <p className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                    Sem II SGPA
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Introduction & Focus Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="studio-card rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[var(--text-heading)]">
                Engineering Background &amp; Perspective
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {portfolio.about.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {portfolio.about.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="studio-card studio-card-hover rounded-2xl p-5 space-y-2"
                >
                  <h3 className="font-editorial text-base font-semibold text-[var(--text-heading)]">
                    {pillar.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section C: Categorized Technical Skills */}
        <div className="space-y-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
              <Wrench className="w-3.5 h-3.5" />
              <span>Technical Capabilities</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
              Technical Skills by Domain
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolio.skillGroups.map((group) => (
              <div
                key={group.id}
                className="studio-card rounded-2xl p-6 space-y-4"
              >
                <h3 className="font-editorial text-lg font-semibold text-[var(--text-heading)] pb-3 border-b border-[var(--border-hairline)]">
                  {group.category}
                </h3>
                <div className="space-y-3.5">
                  {group.items.map((skill) => (
                    <div key={skill.name} className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[var(--text-heading)]">
                          {skill.name}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
                          {skill.status}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {skill.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section D: Soft Skills */}
        <div className="studio-card rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[var(--text-heading)]">
            Leadership &amp; Professional Skills
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {portfolio.softSkills.map((skill) => (
              <span
                key={skill}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--bg-muted)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Section E: Work Experience */}
        <div className="space-y-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Internships &amp; Work Experience</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
              Practical Industry &amp; Technology Exposure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolio.experience.map((exp) => {
              const isOngoing = exp.status === "Ongoing";
              return (
                <article
                  key={`${exp.organization}-${exp.title}`}
                  className="studio-card rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-editorial text-lg font-semibold text-[var(--text-heading)]">
                          {exp.title}
                        </h3>
                        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] mt-0.5">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>{exp.organization}</span>
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono shrink-0 ${
                          isOngoing
                            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {isOngoing ? (
                          <Clock className="w-3 h-3" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                        <span>{exp.status}</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                      <span>·</span>
                      <span>{exp.type}</span>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {exp.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-hairline)]">
                    {exp.points.map((point) => (
                      <span
                        key={point}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                      >
                        {point}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="space-y-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education Timeline</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
              Academic Progression
            </h2>
          </div>

          <div className="space-y-4">
            {portfolio.education.map((edu) => (
              <div
                key={edu.degree + edu.period}
                className="studio-card rounded-2xl p-6 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[var(--text-heading)]">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-[var(--accent)] font-medium">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    {edu.score && (
                      <span className="inline-block px-2.5 py-1 rounded-full text-xs font-mono bg-[var(--bg-muted)] text-[var(--text-heading)]">
                        {edu.score}
                      </span>
                    )}
                    <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                      {edu.period}
                    </p>
                  </div>
                </div>
                {edu.university && (
                  <p className="text-xs text-[var(--text-muted)]">
                    {edu.university}
                  </p>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {edu.focus.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={portraitItems}
        activeIndex={photoIdx}
        onClose={() => setPhotoIdx(null)}
        onChangeIndex={setPhotoIdx}
      />
    </section>
  );
}
