"use client";

import { motion } from "framer-motion";
import {
  BatteryCharging,
  Car,
  Compass,
  Cpu,
  Sun,
  Wind,
} from "lucide-react";

const interests = [
  {
    code: "01",
    title: "Automotive R&D",
    detail:
      "Vehicle subsystems, drivetrain geometry, structural layouts, and student engineering design teams.",
    icon: Car,
  },
  {
    code: "02",
    title: "Mechanical Design",
    detail:
      "Engineering mechanics, machine component fundamentals, tolerances, and manufacturable assemblies.",
    icon: Compass,
  },
  {
    code: "03",
    title: "CAD/CAM",
    detail:
      "2D orthographic drafting, dimensioning standards, and foundational 3D part workflows in AutoCAD.",
    icon: Cpu,
  },
  {
    code: "04",
    title: "HVAC&R",
    detail:
      "Thermal comfort systems, refrigeration cycles, low-GWP refrigerants, and indoor air quality concepts.",
    icon: Wind,
  },
  {
    code: "05",
    title: "EV Technology",
    detail:
      "Electric 2W/3W battery swapping layouts, charging workflows, and sustainable urban mobility systems.",
    icon: BatteryCharging,
  },
  {
    code: "06",
    title: "Renewable Energy",
    detail:
      "Solar PV power conversion, battery storage sizing, and energy-efficiency monitoring tools.",
    icon: Sun,
  },
];

export default function TechnicalInterests() {
  return (
    <section
      id="interests"
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
              Engineering Focus
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)]">
              Technical Interests
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md">
            Core mechanical engineering domains guiding coursework, projects, and internship goals.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {interests.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.03 }}
                className="studio-card rounded-2xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-[var(--bg-muted)] border border-[var(--border-hairline)]">
                    <Icon className="w-5 h-5 text-[var(--accent)]" />
                  </div>
                  <span className="text-xs font-mono text-[var(--text-secondary)]">
                    {item.code}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[var(--text-heading)]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
