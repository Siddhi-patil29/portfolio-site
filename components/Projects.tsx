"use client";

import { portfolio } from "@/data/portfolio";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800/60 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 text-primary dark:text-blue-300"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolio.projects.map((proj, idx) => {
            const hasLive = Boolean(proj.live && proj.live !== "#");
            const hasRepo = Boolean(proj.repo && proj.repo !== "#");

            return (
              <motion.div
                key={idx}
                className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col justify-between"
                whileHover={{ y: -3 }}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="text-xl font-semibold text-primary dark:text-blue-300">
                      {proj.name}
                    </h3>
                    {proj.status && (
                      <span className="shrink-0 px-2.5 py-0.5 text-xs font-medium rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                        {proj.status}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {proj.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-primary/10 dark:bg-blue-900/40 text-primary dark:text-blue-200 rounded-md text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(hasLive || hasRepo) && (
                    <div className="flex space-x-4 pt-2 border-t border-gray-100 dark:border-gray-800">
                      {hasLive && (
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-primary dark:text-blue-300 hover:underline"
                        >
                          Live Demo <ExternalLink size={14} />
                        </a>
                      )}
                      {hasRepo && (
                        <a
                          href={proj.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-primary dark:text-blue-300 hover:underline"
                        >
                          GitHub <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
