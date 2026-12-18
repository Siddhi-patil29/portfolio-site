"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  ShieldCheck,
} from "lucide-react";
import {
  portfolio,
  type CertCategory,
  type CertificationItem,
} from "@/data/portfolio";
import ImageLightbox, { LightboxItem } from "./ImageLightbox";

const CERT_CATEGORIES: readonly ("All" | CertCategory)[] = [
  "All",
  "Mechanical Engineering",
  "CAD and Engineering Software",
  "Renewable Energy",
  "Programming",
  "AI and Technology",
  "Professional Development",
];

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | CertCategory
  >("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredCerts = useMemo(() => {
    if (selectedCategory === "All") return portfolio.certifications;
    return portfolio.certifications.filter(
      (cert) => cert.category === selectedCategory
    );
  }, [selectedCategory]);

  const previewableCerts = useMemo(
    () => filteredCerts.filter((c) => Boolean(c.fileUrl)),
    [filteredCerts]
  );

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      previewableCerts.map((cert) => ({
        title: cert.title,
        subtitle: [cert.issuer, cert.date].filter(Boolean).join(" · "),
        src: cert.fileUrl!,
        kind: cert.fileUrl!.endsWith(".pdf") ? "pdf" : "image",
        externalUrl: cert.credentialUrl,
        downloadName: `${cert.id}.jpg`,
      })),
    [previewableCerts]
  );

  const openCert = (cert: CertificationItem) => {
    if (!cert.fileUrl) return;
    const idx = previewableCerts.findIndex((item) => item.id === cert.id);
    if (idx >= 0) setLightboxIdx(idx);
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
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials &amp; Certifications</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[var(--text-heading)] tracking-tight">
            Certifications, Societies &amp; Training
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Organized across mechanical engineering, CAD/MATLAB software,
            renewable energy, programming, AI workflows, and technical
            competitions. Certificate previews preserve each original document&apos;s
            aspect ratio without cropping seals or signatures.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {CERT_CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? portfolio.certifications.length
                : portfolio.certifications.filter((c) => c.category === category)
                    .length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                  active
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent shadow-xs"
                    : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-heading)]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] font-mono ${
                    active ? "opacity-85" : "text-[var(--text-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <article
              key={cert.id}
              className="studio-card studio-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Document Preview preserving original aspect ratio */}
                {cert.fileUrl ? (
                  <button
                    type="button"
                    onClick={() => openCert(cert)}
                    aria-label={`View full certificate for ${cert.title}`}
                    className="w-full bg-[var(--bg-muted)]/70 border-b border-[var(--border-hairline)] p-3 flex items-center justify-center min-h-[200px] max-h-[250px] cursor-zoom-in group overflow-hidden"
                  >
                    <img
                      src={cert.fileUrl}
                      alt={`${cert.title} — ${cert.issuer}`}
                      className="max-h-[224px] w-auto max-w-full object-contain rounded-lg shadow-xs transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </button>
                ) : (
                  <div className="w-full bg-[var(--bg-muted)]/60 border-b border-[var(--border-hairline)] px-5 py-7 flex flex-col items-center justify-center text-center min-h-[160px] space-y-2">
                    <ShieldCheck className="w-6 h-6 text-[var(--accent)]" />
                    <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-heading)]">
                      Verified Credential Record
                    </span>
                    <p className="text-xs text-[var(--text-muted)] max-w-xs">
                      {cert.credentialUrl
                        ? "Verify directly via issuer verification URL below."
                        : "Listed from verified completion records."}
                    </p>
                  </div>
                )}

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-[var(--accent)] truncate">
                      {cert.category}
                    </span>
                    {cert.date && (
                      <span className="inline-flex items-center gap-1 text-[var(--text-muted)] shrink-0">
                        <Calendar className="w-3 h-3" />
                        {cert.date}
                      </span>
                    )}
                  </div>

                  <h2 className="font-editorial text-lg font-bold text-[var(--text-heading)] leading-snug">
                    {cert.title}
                  </h2>

                  <p className="text-xs font-medium text-[var(--text-primary)]">
                    {cert.issuer}
                  </p>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {cert.summary}
                  </p>

                  {cert.credentialId && (
                    <p className="text-[10px] font-mono text-[var(--text-muted)] pt-1 break-all">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Bar */}
              <div className="px-5 pb-5 pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-2">
                {cert.fileUrl && (
                  <button
                    type="button"
                    onClick={() => openCert(cert)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>
                )}

                {cert.fileUrl && (
                  <a
                    href={cert.fileUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-heading)] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </a>
                )}

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:bg-[var(--bg-muted)] transition-colors"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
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
