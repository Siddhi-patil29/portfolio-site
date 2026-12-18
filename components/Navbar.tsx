"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  Home,
  Menu,
  Moon,
  Sparkles,
  Sun,
  SunMedium,
  X,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ImageLightbox, { LightboxItem } from "./ImageLightbox";
import { type ThemeMode, useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/co-curricular", label: "Co-curricular" },
  { href: "/extra-curricular", label: "Extra-curricular" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
] as const;

const THEME_OPTIONS: {
  id: ThemeMode;
  label: string;
  icon: typeof Sun;
  hint: string;
}[] = [
  { id: "pure", label: "White", icon: Sun, hint: "Pure white studio theme" },
  { id: "warm", label: "Warm", icon: SunMedium, hint: "Warm ivory studio theme" },
  { id: "dark", label: "Dark", icon: Moon, hint: "Dark graphite studio theme" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [resumeIdx, setResumeIdx] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { theme, mounted, setTheme, motionEnabled, setMotionEnabled } =
    useTheme();

  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeTheme: ThemeMode = mounted ? theme : "pure";
  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const resumeItems: LightboxItem[] = [
    {
      title: `${portfolio.profile.name} — Curriculum Vitae`,
      subtitle: `${portfolio.profile.title} · ${portfolio.profile.leadershipRole}`,
      src: portfolio.profile.resumeUrl,
      kind: "pdf",
      downloadName: "Siddhi_Dattatray_Patil_Resume.pdf",
    },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[var(--bg-page)]/92 backdrop-blur-xl border-[var(--border-hairline)] shadow-[0_10px_30px_-24px_rgba(15,23,42,0.35)]"
            : "bg-[var(--bg-page)]/80 backdrop-blur-md border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="Siddhi Patil Home"
          >
            <div className="w-9 h-9 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] flex items-center justify-center shadow-xs group-hover:border-[var(--accent)] transition-colors">
              <span className="font-editorial text-xs font-bold tracking-wider text-[var(--text-heading)]">
                {portfolio.profile.initials}
              </span>
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="text-[13px] font-semibold text-[var(--text-heading)] tracking-tight">
                {portfolio.profile.shortName}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] mt-1">
                B.Tech Mechanical
              </span>
            </div>
          </Link>

          {/* Desktop Floating Pill Navigation */}
          <nav
            aria-label="Primary Portfolio Navigation"
            className="hidden xl:flex items-center gap-0.5 px-1.5 py-1 rounded-full bg-[var(--bg-surface)]/95 border border-[var(--border-hairline)] shadow-[0_6px_20px_-14px_rgba(15,23,42,0.3)]"
          >
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    active
                      ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-xs"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-muted)]"
                  }`}
                >
                  {item.href === "/" && <Home className="w-3.5 h-3.5" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Motion toggle */}
            <button
              type="button"
              onClick={() => setMotionEnabled(!motionEnabled)}
              title={
                motionEnabled
                  ? "3D & motion enabled (click for calm mode)"
                  : "Calm static mode active (click to enable motion)"
              }
              aria-pressed={!motionEnabled}
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                motionEnabled
                  ? "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-heading)]"
                  : "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{motionEnabled ? "Motion" : "Calm"}</span>
            </button>

            {/* 3-option Theme Toggle */}
            <div
              role="group"
              aria-label="Theme mode selector"
              className="hidden sm:flex items-center p-0.5 rounded-full bg-[var(--bg-muted)] border border-[var(--border-hairline)]"
            >
              {THEME_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const isSelected = activeTheme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTheme(opt.id)}
                    title={opt.hint}
                    aria-pressed={isSelected}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[var(--bg-surface)] text-[var(--text-heading)] shadow-xs"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span className="hidden lg:inline">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setResumeIdx(0)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] transition-colors shadow-xs cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="xl:hidden p-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile Compact Route Strip (visible on md-lg below 1280px when menu is closed) */}
        <div className="hidden md:flex xl:hidden items-center justify-center gap-1 px-4 pb-2.5 overflow-x-auto">
          {NAV_LINKS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-muted)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-4 space-y-3 shadow-lg">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenForPath(null)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors border ${
                      active
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent"
                        : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-heading)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
              <div className="flex items-center p-0.5 rounded-full bg-[var(--bg-muted)] border border-[var(--border-hairline)]">
                {THEME_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = activeTheme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTheme(opt.id)}
                      aria-pressed={isSelected}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer ${
                        isSelected
                          ? "bg-[var(--bg-surface)] text-[var(--text-heading)] shadow-xs"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMotionEnabled(!motionEnabled)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer"
                >
                  {motionEnabled ? "Motion On" : "Calm Mode"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenForPath(null);
                    setResumeIdx(0);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Resume
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <ImageLightbox
        items={resumeItems}
        activeIndex={resumeIdx}
        onClose={() => setResumeIdx(null)}
        onChangeIndex={setResumeIdx}
      />
    </>
  );
}
