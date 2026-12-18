"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Briefcase,
  Compass,
  GraduationCap,
  HeartHandshake,
  User,
  Wrench,
} from "lucide-react";

const ABOUT_TABS = [
  { href: "/about", label: "Overview", icon: User },
  { href: "/about/skills", label: "Technical Skills", icon: Wrench },
  { href: "/about/soft-skills", label: "Soft Skills", icon: HeartHandshake },
  { href: "/about/experience", label: "Experience", icon: Briefcase },
  { href: "/about/education", label: "Education", icon: GraduationCap },
  { href: "/about/interests", label: "Interests", icon: Compass },
] as const;

export default function AboutSubNav() {
  const pathname = usePathname();

  return (
    <div className="sticky top-16 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-page)]/92 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <span className="sm:hidden text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
            About Section
          </span>
        </div>

        <nav
          aria-label="About section tabs"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0"
        >
          {ABOUT_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
                  active
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent shadow-xs"
                    : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-heading)] hover:border-[var(--border-strong)]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
