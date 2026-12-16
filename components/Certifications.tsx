"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  FileText,
  X,
} from "lucide-react";
import { portfolio, type CertificationItem } from "@/data/portfolio";
import ImageLightbox, { type LightboxItem } from "./ImageLightbox";

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const certsWithFiles = portfolio.certifications.filter((c) => Boolean(c.fileUrl));
  const lightboxItems: LightboxItem[] = certsWithFiles.map((c) => ({
    title: c.title,
    subtitle: c.issuer,
    src: c.fileUrl!,
    kind: c.fileUrl!.toLowerCase().endsWith(".pdf") ? "pdf" : "image",
    externalUrl: c.credentialUrl,
    downloadName: `${c.id}${c.fileUrl!.toLowerCase().endsWith(".pdf") ? ".pdf" : ".jpg"}`,
  }));

  const openFilePreview = (cert: CertificationItem) => {
    if (!cert.fileUrl) return;
    const idx = certsWithFiles.findIndex((c) => c.id === cert.id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 px-4 sm:px-6 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
              06 · Verified Learning &amp; Credentials
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Certifications
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md">
            Verified technical certifications and job simulations across Agentic AI, Cloud, Cybersecurity, and Programming.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolio.certifications.map((cert) => {
            const hasFile = Boolean(cert.fileUrl);
            const hasUrl = Boolean(cert.credentialUrl);

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="studio-card rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Certificate Thumbnail Preview or Clean Credential Seal */}
                  {hasFile ? (
                    <button
                      type="button"
                      onClick={() => openFilePreview(cert)}
                      className="w-full h-44 bg-[var(--bg-muted)] border-b border-[var(--border-hairline)] overflow-hidden relative group"
                    >
                      {cert.fileUrl!.toLowerCase().endsWith(".pdf") ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[var(--text-secondary)]">
                          <FileText size={32} className="text-[var(--accent)]" />
                          <span className="text-xs font-medium">
                            PDF Certificate Preview
                          </span>
                        </div>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={cert.fileUrl}
                          alt={cert.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      )}
                    </button>
                  ) : (
                    <div className="px-5 py-4 bg-[var(--bg-muted)]/60 border-b border-[var(--border-hairline)] flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {cert.category}
                      </span>
                      <Award size={18} className="text-[var(--accent)]" />
                    </div>
                  )}

                  <div className="p-5 space-y-2">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-medium text-[var(--text-secondary)]">
                      {cert.issuer}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cert.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-2">
                  {hasFile && (
                    <>
                      <button
                        type="button"
                        onClick={() => openFilePreview(cert)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-white text-xs font-medium hover:opacity-90 transition"
                      >
                        <Eye size={13} /> View Certificate
                      </button>
                      <a
                        href={cert.fileUrl}
                        download
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
                      >
                        <Download size={13} /> Download
                      </a>
                    </>
                  )}

                  {hasUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                        hasFile
                          ? "border border-[var(--border-hairline)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                          : "bg-[var(--accent)] text-white hover:opacity-90"
                      }`}
                    >
                      Verify Credential <ExternalLink size={12} />
                    </a>
                  )}

                  {!hasFile && !hasUrl && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
                    >
                      <Eye size={13} /> Credential Details
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Details Modal for certificates awaiting original file/URL upload */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full studio-card rounded-3xl p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {selectedCert.category}
                </p>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mt-1">
                  {selectedCert.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  Issued by {selectedCert.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate details"
                className="p-1.5 rounded-lg hover:bg-[var(--bg-muted)] transition"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {selectedCert.summary}
            </p>

            <div className="rounded-xl bg-[var(--bg-muted)]/80 border border-[var(--border-hairline)] p-3.5 text-xs text-[var(--text-secondary)]">
              Original certificate image/PDF or LinkedIn credential link can be attached here once provided — no placeholder certificate image is shown.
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
