"use client";

import { portfolio } from "@/data/portfolio";
import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = Object.entries(portfolio.skills);

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800/60 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 text-primary dark:text-blue-300"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Skills
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map(([category, items]) => (
            <motion.div
              key={category}
              className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800"
              whileHover={{ y: -3 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-primary dark:text-blue-300">
                {category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {(items as string[]).map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1.5 bg-primary/10 dark:bg-blue-900/40 rounded-md text-sm font-medium text-primary dark:text-blue-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
