"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Building, Calendar, Compass, Maximize2, Users } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox, { LightboxItem } from "./ImageLightbox";

export default function Leadership() {
  const [galleryIdx, setGalleryIdx] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = portfolio.cocurricular.gallery.map(
    (item) => ({
      title: item.title,
      subtitle: item.date ? `${item.caption} (${item.date})` : item.caption,
      src: item.src,
      kind: "image",
    })
  );

  return (
    <section className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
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
            <Compass className="w-3.5 h-3.5" />
            <span>Co-Curricular &amp; Leadership</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[var(--text-heading)] tracking-tight">
            Engineering Leadership, Chapters &amp; Industrial Exposure
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Student leadership across ISHRAE and MESA, national design
            competitions including SIH 2026 and SAE TIFAN, Daikin poster
            participation, and technical plant visits.
          </p>
        </div>

        {/* Structured Activity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolio.cocurricular.activities.map((activity) => (
            <article
              key={`${activity.title}-${activity.organization}`}
              className="studio-card studio-card-hover rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent)]">
                      <Users className="w-3.5 h-3.5" />
                      <span>{activity.role}</span>
                    </div>
                    <h2 className="font-editorial text-xl font-bold text-[var(--text-heading)]">
                      {activity.title}
                    </h2>
                  </div>
                  {activity.featured && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
                      Featured
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] font-mono">
                  <span className="inline-flex items-center gap-1">
                    <Building className="w-3.5 h-3.5" />
                    {activity.organization}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {activity.date}
                  </span>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[var(--border-hairline)] text-sm">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      Contribution
                    </p>
                    <p className="text-[var(--text-primary)] leading-relaxed">
                      {activity.contribution}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      Key Learning
                    </p>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {activity.learning}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Visual Event & Industrial Visit Gallery (4:3) */}
        <div className="space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
              Documented Photographs
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
              Event, Competition &amp; Plant Visit Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {portfolio.cocurricular.gallery.map((photo, idx) => (
              <figure
                key={photo.src}
                className="studio-card studio-card-hover rounded-2xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setGalleryIdx(idx)}
                  aria-label={`Open full view of ${photo.title}`}
                  className="relative w-full aspect-[4/3] bg-[var(--bg-muted)] overflow-hidden block group cursor-zoom-in"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2.5 right-2.5 p-2 rounded-full bg-black/65 text-white backdrop-blur-xs opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>
                <figcaption className="p-4 space-y-1 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--text-heading)]">
                      {photo.title}
                    </h3>
                    {photo.date && (
                      <span className="text-[10px] font-mono text-[var(--text-muted)] shrink-0">
                        {photo.date}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={galleryIdx}
        onClose={() => setGalleryIdx(null)}
        onChangeIndex={setGalleryIdx}
      />
    </section>
  );
}
