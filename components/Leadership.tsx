"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Camera, CheckCircle2, Expand, Users } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox, { type LightboxItem } from "./ImageLightbox";

export default function Leadership() {
  const { primaryRole, otherRoles, photos } = portfolio.leadership;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = photos.map((p) => ({
    title: p.title,
    subtitle: p.caption,
    src: p.src,
    kind: "image",
  }));

  return (
    <section
      id="leadership"
      className="py-20 sm:py-24 px-4 sm:px-6 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
            05 · Engineering Community &amp; Leadership
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            {primaryRole.title} · {primaryRole.organization}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Primary ISHRAE Chapter Card */}
          <motion.div
            className="lg:col-span-7 studio-card rounded-3xl p-6 sm:p-8 space-y-5"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                <Award size={14} /> Primary Chapter Leadership
              </span>
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                {primaryRole.title} — {primaryRole.organization}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {primaryRole.fullOrg}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {primaryRole.summary}
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {primaryRole.responsibilities.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-[var(--bg-muted)]/70 border border-[var(--border-hairline)] p-3.5 text-xs sm:text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2
                    size={16}
                    className="text-[var(--accent)] shrink-0 mt-0.5"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* MESA & SAE Roles */}
          <div className="lg:col-span-5 space-y-4">
            {otherRoles.map((role) => (
              <div
                key={role.organization}
                className="studio-card rounded-2xl p-6 space-y-2"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                  <Users size={13} /> {role.period}
                </span>
                <h4 className="text-lg font-bold text-[var(--text-primary)]">
                  {role.role}
                </h4>
                <p className="text-xs font-medium text-[var(--text-primary)]/80">
                  {role.organization}
                </p>
                <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-secondary)] pt-1">
                  {role.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}

            {photos.length > 0 ? (
              <div className="grid gap-4">
                {photos.map((photo, idx) => (
                  <div
                    key={photo.src}
                    className="studio-card rounded-2xl overflow-hidden"
                  >
                    <div className="relative h-44 w-full bg-[var(--bg-muted)]">
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                          {photo.title}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] truncate">
                          {photo.caption}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--accent)] text-white hover:opacity-90 transition shrink-0"
                      >
                        <Expand size={12} /> View Photo
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="studio-card rounded-2xl p-4 flex items-center gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                <Camera size={18} className="text-[var(--accent)] shrink-0" />
                <span>
                  ISHRAE &amp; MESA event photos can be added anytime — once shared, they display here with full lightbox viewing.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
