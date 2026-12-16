"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, CheckCircle2, Users } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { LeadershipViewport } from "./three/DynamicViewports";

export default function Leadership() {
  const { primaryRole, otherRoles, photos } = portfolio.leadership;

  return (
    <section
      id="leadership"
      className="py-24 px-6 bg-[#0a0e16] border-t border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-sky-400 font-semibold mb-2">
            05 · Engineering Leadership
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            {primaryRole.title} · {primaryRole.organization}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: ISHRAE + MESA + SAE Cards */}
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              className="glass-panel rounded-3xl p-6 sm:p-8 border-sky-400/30 space-y-5"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-400">
                    <Award size={14} /> Primary Chapter Leadership
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">
                    {primaryRole.title} — {primaryRole.organization}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {primaryRole.fullOrg}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {primaryRole.summary}
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                {primaryRole.responsibilities.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-[#0b1018] border border-slate-800 p-3 text-xs sm:text-sm text-slate-200"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-sky-400 shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4">
              {otherRoles.map((role) => (
                <div
                  key={role.organization}
                  className="rounded-2xl bg-[#111620]/85 border border-slate-800 p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs text-sky-400 font-semibold">
                      <Users size={13} /> {role.period}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white">{role.role}</h4>
                  <p className="text-xs font-medium text-slate-300">
                    {role.organization}
                  </p>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-400 pt-1">
                    {role.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {photos.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-4">
                {photos.map((photo) => (
                  <div
                    key={photo.src}
                    className="rounded-2xl overflow-hidden glass-panel"
                  >
                    <div className="relative h-44 w-full">
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-semibold text-white">
                        {photo.title}
                      </p>
                      <p className="text-xs text-slate-400">{photo.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: 3D Conference Stage */}
          <motion.div
            className="lg:col-span-5 h-[360px] sm:h-[440px] rounded-3xl glass-panel overflow-hidden relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#07090d]/85 border border-slate-700/60 text-[11px] uppercase tracking-wider text-sky-300">
              3D ISHRAE Conference Stage
            </div>
            <LeadershipViewport />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
