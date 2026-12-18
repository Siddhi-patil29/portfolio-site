"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, GraduationCap, Maximize2, UserCheck } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox, { LightboxItem } from "../ImageLightbox";

export default function OverviewSection() {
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
    <section className="space-y-10">
      {/* Header */}
      <div className="max-w-3xl space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
          <UserCheck className="w-3.5 h-3.5" />
          <span>Overview · Engineering Profile</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text-heading)] tracking-tight">
          {portfolio.profile.name}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          {portfolio.profile.title} · {portfolio.profile.leadershipRole}
        </p>
      </div>

      {/* Clean Profile Card + Academic Profile Card on Left; Engineering Focus on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          {/* Original Formal Portrait preserved cleanly with object-contain */}
          <div className="studio-card rounded-2xl overflow-hidden group">
            <button
              type="button"
              onClick={() => setPhotoIdx(0)}
              aria-label="View full formal portrait"
              className="relative w-full aspect-[4/4.2] bg-white overflow-hidden block cursor-zoom-in p-2"
            >
              <img
                src={portfolio.profile.profileImage}
                alt={`${portfolio.profile.name} — Formal Portrait`}
                className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent flex items-end justify-between text-white">
                <div className="text-left">
                  <p className="text-xs font-semibold">{portfolio.profile.name}</p>
                  <p className="text-[11px] text-white/85">KBTCOE, Nashik</p>
                </div>
                <span className="p-1.5 rounded-full bg-white/15 backdrop-blur-xs">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          </div>

          {/* Academic Profile Card Directly Below Portrait */}
          <div className="studio-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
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
              <p className="text-xs font-medium text-[var(--text-primary)]">
                {portfolio.about.academic.college}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {portfolio.about.academic.university}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <div className="p-2.5 rounded-xl bg-[var(--bg-muted)]">
                <p className="font-editorial text-lg font-bold text-[var(--text-heading)]">
                  {portfolio.about.academic.cgpa}
                </p>
                <p className="text-[10px] font-mono uppercase text-[var(--text-muted)] mt-0.5">
                  First-Year CGPA
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-muted)]">
                <p className="font-editorial text-lg font-bold text-[var(--text-heading)]">
                  {portfolio.about.academic.sem1}
                </p>
                <p className="text-[10px] font-mono uppercase text-[var(--text-muted)] mt-0.5">
                  Sem I SGPA
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-muted)]">
                <p className="font-editorial text-lg font-bold text-[var(--text-heading)]">
                  {portfolio.about.academic.sem2}
                </p>
                <p className="text-[10px] font-mono uppercase text-[var(--text-muted)] mt-0.5">
                  Sem II SGPA
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Engineering Introduction & Pillars */}
        <div className="lg:col-span-7 space-y-6">
          <div className="studio-card rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[var(--text-heading)]">
              Engineering Foundation &amp; Focus
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {portfolio.about.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {portfolio.about.pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="studio-card studio-card-hover rounded-2xl p-5 space-y-1.5"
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

          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link
              href="/about/skills"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] transition-colors"
            >
              <span>Explore Technical Skills</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/about/experience"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:bg-[var(--bg-muted)] transition-colors"
            >
              <span>Experience Timeline</span>
            </Link>
            <Link
              href="/about/interests"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-heading)] transition-colors"
            >
              <span>Engineering Interests</span>
            </Link>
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
