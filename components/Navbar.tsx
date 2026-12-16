"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Cricket" },
  { href: "#leadership", label: "Leadership" },
  { href: "#certifications", label: "Certificates" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#07090d]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Left: Engineering Identity & Location */}
        <Link href="#hero" className="flex items-center gap-3 min-w-0">
          <div className="relative w-9 h-9 rounded-full overflow-hidden border border-sky-400/40 bg-slate-900 shrink-0">
            <Image
              src={portfolio.profile.profileImage}
              alt={portfolio.profile.shortName}
              fill
              sizes="36px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <span className="block text-sm font-semibold tracking-wider text-slate-100 truncate">
              {portfolio.profile.shortName}
            </span>
            <span className="hidden sm:flex items-center gap-1 text-[11px] text-slate-400">
              <MapPin size={10} className="text-sky-400" />
              India / Maharashtra / Nashik
            </span>
          </div>
        </Link>

        {/* Center: Floating Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#111620]/90 border border-slate-700/50 shadow-lg"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-sky-500/15 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Resume quick pill + Mobile menu toggle */}
        <div className="flex items-center gap-2">
          <a
            href={portfolio.profile.resumeUrl}
            download="Siddhi_Patil_Resume.pdf"
            className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30 hover:bg-sky-500/25 transition"
          >
            Resume PDF
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="lg:hidden px-6 pb-4 pt-2 border-t border-slate-800/80 bg-[#07090d]/95 grid grid-cols-2 gap-2 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
