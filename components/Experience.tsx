"use client";

import { portfolio } from "@/data/portfolio";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 text-primary dark:text-blue-300"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Internship & Leadership
        </motion.h2>
        <div className="space-y-6">
          {portfolio.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
              whileHover={{ y: -2 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-xl font-semibold text-primary dark:text-blue-300">
                  {exp.role}
                </h3>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 dark:bg-blue-900/40 text-primary dark:text-blue-200">
                  {exp.dates}
                </span>
              </div>
              <p className="text-base font-medium text-gray-800 dark:text-gray-200 mb-3">
                {exp.company}
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
