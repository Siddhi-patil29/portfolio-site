"use client";

import { portfolio } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Award, GraduationCap, Trophy } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 text-primary dark:text-blue-300"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Education & Achievements
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {portfolio.education.map((edu, idx) => (
            <motion.div
              key={idx}
              className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center gap-2 text-primary dark:text-blue-300 mb-2">
                <GraduationCap size={20} />
                <h3 className="text-lg font-semibold">{edu.degree}</h3>
              </div>
              <p className="text-gray-800 dark:text-gray-200 font-medium mb-1">
                {edu.institution}
              </p>
              {edu.years && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {edu.years}
                </p>
              )}
              {edu.details && edu.details.length > 0 && (
                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300 mt-2">
                  {edu.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center gap-2 text-primary dark:text-blue-300 mb-4">
              <Award size={20} />
              <h3 className="text-xl font-semibold">Certifications</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 text-sm sm:text-base">
              {portfolio.certifications.map((cert, i) => (
                <li key={i}>{cert}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center gap-2 text-primary dark:text-blue-300 mb-4">
              <Trophy size={20} />
              <h3 className="text-xl font-semibold">Achievements & Activities</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 text-sm sm:text-base">
              {portfolio.achievements.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
