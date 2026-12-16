"use client";

import { useSyncExternalStore } from "react";
import { portfolio } from "@/data/portfolio";
import { Code2, Github, Linkedin, Mail } from "lucide-react";

const emptySubscribe = () => () => {};

export default function Footer() {
  const { profile } = portfolio;
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear().toString(),
    () => "2026"
  );

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {profile.name}
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            {profile.title} · {profile.leadershipRole}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={profile.googleDev}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Developer Profile"
            className="p-2 rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
          >
            <Code2 className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="p-2 rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-[var(--text-secondary)]">
          © {year} {profile.shortName}.
        </p>
      </div>
    </footer>
  );
}
