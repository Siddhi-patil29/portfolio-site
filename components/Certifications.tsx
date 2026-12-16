"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, FileCheck2, X } from "lucide-react";
import { portfolio, type CertificationItem } from "@/data/portfolio";
import { CertificationsViewport } from "./three/DynamicViewports";

export default function Certifications() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );

  return (
    <section
      id="certifications"
      className="py-24 px-6 bg-[#07090d] bg-blueprint-grid border-t border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-sky-400 font-semibold mb-2">
              06 · Verified Credentials
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Certifications &amp; Learning Journey
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Click any certificate card to inspect details or open the verified credential link.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* 3D Metallic Certificate Vault */}
          <div className="lg:col-span-5 h-[340px] sm:h-[400px] rounded-3xl glass-panel overflow-hidden relative">
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#07090d]/85 border border-slate-700/60 text-[11px] uppercase tracking-wider text-sky-300">
              3D Metallic Credential Vault
            </div>
            <CertificationsViewport activeIndex={activeIndex} />
          </div>

          {/* Clickable Gallery Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {portfolio.certifications.map((cert, idx) => {
              const targetUrl = cert.fileUrl || cert.credentialUrl;
              return (
                <div
                  key={cert.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`rounded-2xl p-5 border transition cursor-pointer flex flex-col justify-between ${
                    idx === activeIndex
                      ? "bg-[#141c2b] border-sky-400/55 shadow-lg shadow-sky-500/10"
                      : "bg-[#10151f]/85 border-slate-800 hover:border-slate-600"
                  }`}
                  onClick={() => setSelectedCert(cert)}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                        {cert.category}
                      </span>
                      <Award size={16} className="text-slate-400" />
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-300">
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-sky-300 font-medium inline-flex items-center gap-1">
                      <FileCheck2 size={13} /> Inspect Certificate
                    </span>
                    {targetUrl && (
                      <a
                        href={targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-slate-300 hover:text-white inline-flex items-center gap-1"
                      >
                        Verify <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="max-w-lg w-full glass-panel rounded-3xl p-6 sm:p-8 space-y-5 border border-sky-400/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-sky-400 font-semibold">
                  {selectedCert.category}
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {selectedCert.title}
                </h3>
                <p className="text-sm text-slate-300 mt-0.5">
                  Issued by: {selectedCert.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate details"
                className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedCert.summary}
            </p>

            {selectedCert.fileUrl || selectedCert.credentialUrl ? (
              <a
                href={selectedCert.fileUrl || selectedCert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-500 text-slate-950 font-semibold text-sm hover:bg-sky-400 transition"
              >
                Open Original Credential <ExternalLink size={15} />
              </a>
            ) : (
              <div className="rounded-xl bg-[#0b1018] border border-slate-700/70 p-3.5 text-xs text-slate-300">
                Original certificate PDF/image or credential URL can be linked directly once shared from your LinkedIn/files.
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
