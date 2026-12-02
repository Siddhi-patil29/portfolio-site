"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto flex flex-col items-center md:flex-row gap-10">
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {portfolio.profileImage ? (
            <Image
              src={portfolio.profileImage}
              alt={`${portfolio.name} profile picture`}
              width={192}
              height={192}
              className="w-44 h-44 md:w-48 md:h-48 rounded-full object-cover object-top bg-white shadow-lg border-4 border-primary/15 dark:border-blue-400/20"
            />
          ) : (
            <div
              aria-label={portfolio.name}
              className="w-44 h-44 md:w-48 md:h-48 rounded-full bg-primary dark:bg-blue-900 text-white flex items-center justify-center text-4xl font-bold shadow-lg border-4 border-primary/15 dark:border-blue-400/30 select-none"
            >
              {portfolio.initials}
            </div>
          )}
        </motion.div>

        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4 text-primary dark:text-blue-300">
            About Me
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
            {portfolio.about}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
