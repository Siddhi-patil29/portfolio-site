"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Award, Calendar, Maximize2, Medal, Trophy } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox, { LightboxItem } from "./ImageLightbox";

export default function Achievements() {
  const [galleryIdx, setGalleryIdx] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = portfolio.extracurricular.gallery.map(
    (item) => ({
      title: item.title,
      subtitle: item.date ? `${item.caption} (${item.date})` : item.caption,
      src: item.src,
      kind: "image",
    })
  );

  const heroPhoto = portfolio.extracurricular.gallery[0];
  const supportingPhotos = portfolio.extracurricular.gallery.slice(1);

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
            <Trophy className="w-3.5 h-3.5" />
            <span>Extra-Curricular &amp; Athletics</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[var(--text-heading)] tracking-tight">
            Cricket Leadership, State Honours &amp; Athletics
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Competitive state-level cricket and athletics shaped the calm under
            pressure, accountability, and team discipline that carry directly
            into engineering leadership.
          </p>
        </div>

        {/* Hero Feature Split */}
        {heroPhoto && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="studio-card rounded-2xl overflow-hidden group">
                <button
                  type="button"
                  onClick={() => setGalleryIdx(0)}
                  aria-label={`Inspect ${heroPhoto.title}`}
                  className="relative w-full aspect-[4/3] bg-[var(--bg-muted)] overflow-hidden block cursor-zoom-in"
                >
                  <img
                    src={heroPhoto.src}
                    alt={heroPhoto.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 text-white text-xs backdrop-blur-xs">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Photo</span>
                  </span>
                </button>
                <div className="p-4 border-t border-[var(--border-hairline)]">
                  <p className="text-sm font-semibold text-[var(--text-heading)]">
                    {heroPhoto.title}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {heroPhoto.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Achievement Highlights */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {portfolio.extracurricular.highlights.map((item) => (
                <article
                  key={item.title}
                  className="studio-card studio-card-hover rounded-2xl p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Medal className="w-3 h-3" />
                        <span>{item.badge}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)]">
                        <Calendar className="w-3 h-3" />
                        {item.period}
                      </span>
                    </div>
                    <h2 className="font-editorial text-lg font-bold text-[var(--text-heading)]">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Complete Sports & Athletics Gallery (4:3) */}
        <div className="space-y-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
              <Award className="w-3.5 h-3.5" />
              <span>Original Sports Photography</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
              Trophy, Medal, Athletics &amp; Marathon Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {supportingPhotos.map((photo, offsetIdx) => {
              const globalIdx = offsetIdx + 1;
              return (
                <figure
                  key={photo.src}
                  className="studio-card studio-card-hover rounded-2xl overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setGalleryIdx(globalIdx)}
                    aria-label={`Open full view of ${photo.title}`}
                    className="relative w-full aspect-[4/3] bg-[var(--bg-muted)] overflow-hidden block group cursor-zoom-in"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <span className="absolute bottom-2.5 right-2.5 p-2 rounded-full bg-black/65 text-white backdrop-blur-xs">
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
              );
            })}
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
