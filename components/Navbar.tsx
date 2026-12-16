"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Download, Menu, Moon, Sparkles, Sun, Waves, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useTheme, type ThemeMode } from "./ThemeProvider";
import ImageLightbox from "./ImageLightbox";

const navLinks = [
  { id: "hero", href: "#hero", label: "Home" },
  { id: "about", href: "#about", label: "About" },
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "projects", href: "#projects", label: "Work" },
  { id: "achievements", href: "#achievements", label: "Achievements" },
  { id: "leadership", href: "#leadership", label: "Leadership" },
  { id: "certifications", href: "#certifications", label: "Certifications" },
  { id: "education", href: "#education", label: "Education" },
  { id: "contact", href: "#contact", label: "Contact" },
];

const themeOptions: { id: ThemeMode; label: string; icon: typeof Sun }[] = [
  { id: "pure", label: "White", icon: Sun },
  { id: "warm", label: "Warm", icon: Sparkles },
  { id: "dark", label: "Dark", icon: Moon },
];

export default function Navbar() {
  const { theme, mounted, setTheme, motionEnabled, setMotionEnabled } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const currentTheme: ThemeMode = mounted ? theme : "pure";

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-page)]/90 backdrop-blur-xl transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          {/* Left: Avatar & Identity */}
          <Link href="#hero" className="flex items-center gap-3 min-w-0">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[var(--border-hairline)] bg-white shrink-0">
              <Image
                src={portfolio.profile.profileImage}
                alt={portfolio.profile.shortName}
                fill
                sizes="36px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <span className="block text-sm font-semibold text-[var(--text-primary)] truncate">
                {portfolio.profile.shortName}
              </span>
              <span className="hidden sm:block text-[11px] text-[var(--text-secondary)] truncate">
                Nashik, India
              </span>
            </div>
          </Link>

          {/* Center: Clean Single-Row Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-0.5 px-1.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] shadow-xs shrink-0"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`px-2.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[var(--btn-primary-bg)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Motion Toggle + 3-Option Theme Selector + View Resume + Mobile Toggle */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setMotionEnabled(!motionEnabled)}
              aria-pressed={motionEnabled}
              title="Toggle 3D gear rotation & motion"
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[10px] font-mono uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 transition"
            >
              <Waves size={11} className={motionEnabled ? "text-cyan-600 dark:text-cyan-400" : ""} />
              <span>{motionEnabled ? "Motion On" : "Motion Off"}</span>
            </button>

            <div
              role="group"
              aria-label="Color theme selector"
              className="inline-flex items-center p-0.5 rounded-full bg-[var(--bg-muted)] border border-[var(--border-hairline)] shrink-0"
            >
              {themeOptions.map((opt) => {
                const Icon = opt.icon;
                const active = currentTheme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTheme(opt.id)}
                    aria-pressed={active}
                    title={`${opt.label} theme`}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition ${
                      active
                        ? "bg-[var(--btn-primary-bg)] text-white shadow-xs"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon size={12} />
                    <span className="hidden md:inline">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--btn-primary-bg)] text-white whitespace-nowrap shrink-0 hover:opacity-90 transition"
            >
              <Download size={13} />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="xl:hidden p-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="xl:hidden px-4 sm:px-6 pb-4 pt-2 border-t border-[var(--border-hairline)] bg-[var(--bg-page)]/95 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm"
          >
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                  activeId === link.id
                    ? "bg-[var(--btn-primary-bg)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setResumeOpen(true);
              }}
              className="sm:hidden col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[var(--btn-primary-bg)] text-white"
            >
              <Download size={14} /> View / Download Resume PDF
            </button>
          </nav>
        )}
      </header>

      <ImageLightbox
        items={[
          {
            title: `${portfolio.profile.shortName} – Resume`,
            subtitle: `${portfolio.profile.title} · KBTCOE, Nashik`,
            src: portfolio.profile.resumeUrl,
            kind: "pdf",
            downloadName: "Siddhi_Patil_Resume.pdf",
          },
        ]}
        activeIndex={resumeOpen ? 0 : null}
        onClose={() => setResumeOpen(false)}
        onChangeIndex={() => {}}
      />
    </>
  );
}
