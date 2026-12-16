"use client";

import { useEffect } from "react";
import { ChevronLeft, ChevronRight, Download, ExternalLink, X } from "lucide-react";

export interface LightboxItem {
  title: string;
  subtitle?: string;
  src: string;
  kind?: "image" | "pdf";
  externalUrl?: string;
  downloadName?: string;
}

interface ImageLightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export default function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const item = items[activeIndex];
  const isPdf = item.kind === "pdf" || item.src.toLowerCase().endsWith(".pdf");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-2xl bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border-hairline)]">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-semibold truncate">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-xs text-[var(--text-secondary)] truncate">
                {item.subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={item.src}
              download={item.downloadName || true}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-hairline)] hover:bg-[var(--bg-muted)] transition"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Download</span>
            </a>

            <a
              href={item.externalUrl || item.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--btn-primary-bg)] text-white hover:opacity-90 transition"
            >
              <ExternalLink size={14} />
              <span className="hidden sm:inline">Open Full</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="p-1.5 rounded-lg hover:bg-[var(--bg-muted)] transition"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Media body */}
        <div className="relative flex-1 bg-neutral-950/95 flex items-center justify-center min-h-[300px] sm:min-h-[460px] overflow-auto">
          {isPdf ? (
            <iframe
              src={item.src}
              title={item.title}
              className="w-full h-[68vh] border-0 bg-white"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.src}
              alt={item.title}
              className="max-h-[72vh] max-w-full object-contain p-2 select-none"
            />
          )}

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous item"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next item"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
