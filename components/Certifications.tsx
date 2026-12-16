"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  FileText,
} from "lucide-react";
import { portfolio, type CertificationItem } from "@/data/portfolio";
import ImageLightbox, { type LightboxItem } from "./ImageLightbox";

export default function Certifications() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const certsWithFiles = portfolio.certifications.filter((c) => Boolean(c.fileUrl));
  const certsWithoutFiles = portfolio.certifications.filter((c) => !c.fileUrl);

  const lightboxItems: LightboxItem[] = certsWithFiles.map((c) => ({
    title: c.title,
    subtitle: `${c.issuer}${c.date ? ` · ${c.date}` : ""}`,
    src: c.fileUrl!,
    kind: c.fileUrl!.toLowerCase().endsWith(".pdf") ? "pdf" : "image",
    externalUrl: c.credentialUrl,
    downloadName: `${c.id}${c.fileUrl!.toLowerCase().endsWith(".pdf") ? ".pdf" : ".png"}`,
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
      <div className="max-w-7xl mx-auto space-y-12">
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
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)]">
              Certifications
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md">
            Original certificates, official verification links, and verified technical coursework.
          </p>
        </motion.div>

        {/* Visual Certificate Cards (with actual certificate images) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certsWithFiles.map((cert) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="studio-card rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openFilePreview(cert)}
                  className="w-full h-48 bg-[var(--bg-muted)] border-b border-[var(--border-hairline)] overflow-hidden relative group"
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
                      alt={`${cert.title} certificate`}
                      className="w-full h-full object-contain p-2 bg-white group-hover:scale-[1.03] transition duration-300"
                    />
                  )}
                </button>

                <div className="p-4 space-y-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    {cert.category}
                  </span>
                  <h3 className="text-sm font-bold text-[var(--text-heading)] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date}` : ""}
                  </p>
                  {cert.credentialId && (
                    <p className="text-[11px] font-mono text-[var(--text-secondary)] truncate">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openFilePreview(cert)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--btn-primary-bg)] text-white text-[11px] font-medium hover:opacity-90 transition"
                >
                  <Eye size={12} /> View Certificate
                </button>
                <a
                  href={cert.fileUrl}
                  download
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[var(--border-hairline)] text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
                >
                  <Download size={12} /> Download
                </a>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-medium text-[var(--accent)] hover:underline ml-auto"
                  >
                    Verify <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Verified Credentials & Memberships */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[var(--text-heading)]">
            Additional Verified Credentials &amp; Memberships
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certsWithoutFiles.map((cert) => (
              <div
                key={cert.id}
                className="studio-card rounded-2xl p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {cert.category}
                    </span>
                    <Award size={16} className="text-[var(--accent)] shrink-0" />
                  </div>
                  <h4 className="text-base font-bold text-[var(--text-heading)]">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date}` : ""}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed pt-1">
                    {cert.summary}
                  </p>
                </div>

                {cert.credentialUrl && (
                  <div className="pt-2 border-t border-[var(--border-hairline)]">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                    >
                      View Credential <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </div>
            ))}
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
