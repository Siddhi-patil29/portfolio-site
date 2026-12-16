"use client";

import { useSyncExternalStore } from "react";
import { portfolio } from "@/data/portfolio";
import { Github, Linkedin, Mail, Code2 } from "lucide-react";

const emptySubscribe = () => () => {};

export default function Footer() {
  const { profile } = portfolio;
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear().toString(),
    () => "2026"
  );

  return (
    <footer className="bg-[#05070a] text-slate-300 py-10 px-6 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-white">{profile.name}</p>
          <p className="text-xs text-slate-400">
            {profile.title} · {profile.leadershipRole}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full bg-slate-900 border border-slate-800 hover:border-sky-400/50 hover:text-sky-300 transition"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full bg-slate-900 border border-slate-800 hover:border-sky-400/50 hover:text-sky-300 transition"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={profile.googleDev}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Developer Profile"
            className="p-2 rounded-full bg-slate-900 border border-slate-800 hover:border-sky-400/50 hover:text-sky-300 transition"
          >
            <Code2 className="w-4 h-4" />
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
              profile.email
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email via Gmail"
            className="p-2 rounded-full bg-slate-900 border border-slate-800 hover:border-sky-400/50 hover:text-sky-300 transition"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-slate-500">
          © {year} {profile.shortName}. Engineered with Next.js &amp; Three.js.
        </p>
      </div>
    </footer>
  );
}
