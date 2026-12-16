"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Cpu, ShieldCheck } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { HeroViewport } from "./three/DynamicViewports";

export default function Hero() {
  const { profile } = portfolio;

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center py-16 px-6 bg-[#07090d] bg-blueprint-grid overflow-hidden"
    >
      {/* Subtle radial studio spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[620px] h-[620px] rounded-full bg-sky-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 w-[460px] h-[460px] rounded-full bg-[#3a6b9e]/15 blur-[110px]"
      />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 items-center relative z-10">
        {/* Left Column: Engineering Identity */}
        <motion.div
          className="lg:col-span-6 space-y-6 text-center lg:text-left"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111620] border border-sky-400/25 text-xs font-medium tracking-wider uppercase text-sky-300">
            <Cpu size={14} className="text-sky-400" />
            <span>Interactive 3D Mechanical Portfolio</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white">
              {profile.name}
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-slate-200">
              {profile.title}
            </p>
            <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-sky-300">
              <ShieldCheck size={16} className="text-sky-400 shrink-0" />
              <span>{profile.leadershipRole}</span>
            </p>
          </div>

          <blockquote className="text-lg sm:text-xl font-medium italic text-slate-300 border-l-2 border-sky-400/60 pl-4 max-w-xl mx-auto lg:mx-0">
            &ldquo;{profile.tagline}&rdquo;
          </blockquote>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
            {profile.heroIntro}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sky-500 text-slate-950 font-semibold text-sm hover:bg-sky-400 transition shadow-lg shadow-sky-500/20"
            >
              Explore My Work <ArrowRight size={16} />
            </a>

            <a
              href={profile.resumeUrl}
              download="Siddhi_Patil_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-panel text-slate-100 font-medium text-sm hover:border-sky-400/50 transition"
            >
              <Download size={16} className="text-sky-400" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-700 text-slate-200 font-medium text-sm hover:border-slate-500 hover:bg-slate-800/60 transition"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>

          {/* Direct Verified Links */}
          <div className="flex items-center justify-center lg:justify-start gap-4 pt-3 text-xs text-slate-400">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300 transition underline underline-offset-4 decoration-slate-700"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300 transition underline underline-offset-4 decoration-slate-700"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href={profile.googleDev}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300 transition underline underline-offset-4 decoration-slate-700"
            >
              Google Developer
            </a>
            <span>•</span>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                profile.email
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300 transition underline underline-offset-4 decoration-slate-700"
            >
              Gmail
            </a>
          </div>
        </motion.div>

        {/* Right Column: 3D Mechanical Gear & Automotive Turbine */}
        <motion.div
          className="lg:col-span-6 h-[380px] sm:h-[460px] lg:h-[520px] relative rounded-3xl glass-panel overflow-hidden"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#07090d]/80 border border-slate-700/60 text-[11px] tracking-wider uppercase text-slate-300">
            Turbine &amp; Spur Gear Assembly · Interactive 3D
          </div>
          <div className="absolute bottom-4 right-4 z-10 text-[11px] text-slate-400">
            Move cursor or drag to inspect
          </div>
          <HeroViewport />
        </motion.div>
      </div>
    </section>
  );
}
