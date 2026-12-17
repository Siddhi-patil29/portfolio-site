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

const categoryGroups: { label: string; ids: string[] }[] = [
  {
    label: "Mechanical & Academic",
    ids: ["asme-membership", "kthm-chemiad-quiz"],
  },
  {
    label: "Renewable Energy",
    ids: ["yali-renewable"],
  },
  {
    label: "Programming",
    ids: ["python-iitb"],
  },
  {
    label: "AI & Technology",
    ids: ["google-cloud-genai", "genai-simplilearn", "agentic-ai", "hp-life-ai"],
  },
  {
    label: "Professional Development",
    ids: ["unstop-startup", "deloitte-job-sim", "aws-sim", "ethical-hacking"],
  },
];

export default function Certifications() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const featuredCerts = portfolio.certifications.filter((c) => Boolean(c.featured));
  const otherCerts = portfolio.certifications.filter((c) => !c.featured);

  const certsWithFiles = portfolio.certifications.filter((c) => Boolean(c.fileUrl));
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

  const activeIds =
    selectedCategory === "All"
      ? null
      : categoryGroups.find((g) => g.label === selectedCategory)?.ids ?? null;

  const visibleOtherCerts = activeIds
    ? otherCerts.filter((c) => activeIds.includes(c.id))
    : otherCerts;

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
            Core mechanical, CAD, MATLAB, solar PV, and HVAC&amp;R credentials featured first, with categorized additional certifications below.
          </p>
        </motion.div>

        {/* 5 Core Engineering Certificate Cards (Uniform aspect-[16/10] thumbnails) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredCerts.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.05 }}
              className="studio-card rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openFilePreview(cert)}
                  className="w-full aspect-[16/10] bg-white border-b border-[var(--border-hairline)] overflow-hidden relative group"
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

        {/* Categorized Additional Credentials & Memberships */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-[var(--text-heading)]">
              Other Certifications &amp; Credentials
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {["All", ...categoryGroups.map((g) => g.label)].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium transition ${
                    selectedCategory === cat
                      ? "bg-[var(--btn-primary-bg)] text-white"
                      : "border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="studio-card rounded-2xl divide-y divide-[var(--border-hairline)] overflow-hidden">
            {visibleOtherCerts.map((cert) => (
              <div
                key={cert.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--bg-muted)]/40 transition"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Award size={14} className="text-[var(--accent)] shrink-0" />
                    <h4 className="text-sm font-bold text-[var(--text-heading)]">
                      {cert.title}
                    </h4>
                    <span className="text-[11px] font-mono text-[var(--accent)]">
                      {cert.category}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date}` : ""}
                    {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {cert.fileUrl && (
                    <>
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
                    </>
                  )}
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[var(--border-hairline)] text-[11px] font-medium text-[var(--accent)] hover:bg-[var(--bg-muted)] transition"
                    >
                      Verify <ExternalLink size={11} />
                    </a>
                  )}
                </div>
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
