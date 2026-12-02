"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Download } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex flex-col items-center justify-center min-h-[88vh] bg-gradient-to-b from-primary/10 via-primary/5 to-transparent dark:from-blue-950/40 dark:via-gray-900 dark:to-gray-900 px-6 py-16 text-center"
    >
      <motion.div
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 dark:bg-blue-900/40 text-primary dark:text-blue-200 text-sm font-medium mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <MapPin size={14} />
        <span>{portfolio.location}</span>
      </motion.div>

      <motion.h1
        className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary dark:text-white mb-4 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {portfolio.name}
      </motion.h1>

      <motion.h2
        className="text-xl sm:text-2xl font-medium text-gray-700 dark:text-blue-200 mb-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {portfolio.role}
      </motion.h2>

      <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl leading-relaxed">
        {portfolio.tagline}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href="#projects"
          className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 dark:bg-blue-700 dark:hover:bg-blue-600 transition"
        >
          View Projects <ArrowRight className="ml-2" size={18} />
        </a>

        {portfolio.resumeUrl && (
          <a
            href={portfolio.resumeUrl}
            download="Siddhi_Patil_Resume.pdf"
            className="inline-flex items-center px-6 py-3 border border-primary text-primary dark:border-blue-400 dark:text-blue-300 rounded-full font-medium hover:bg-primary/10 dark:hover:bg-blue-900/30 transition"
          >
            <Download className="mr-2" size={18} /> Download Resume
          </a>
        )}
        <a
          href="#contact"
          className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-full font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <Mail className="mr-2" size={18} /> Contact Me
        </a>
      </div>

      <div className="flex gap-5 mt-8">
        <a
          href={portfolio.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.38 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.53-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.72.08-.72 1.18.08 1.8 1.22 1.8 1.22 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.45.11-3.03 0 0 .98-.31 3.2 1.18a11.13 11.13 0 012.91-.39c.99.01 1.99.13 2.91.39 2.22-1.49 3.2-1.18 3.2-1.18.64 1.58.24 2.74.12 3.03.75.81 1.2 1.84 1.2 3.1 0 4.42-2.68 5.4-5.24 5.68.42.36.8 1.09.8 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.21.68.8.56A10.51 10.51 0 0023.5 12c0-6.27-5.23-11.5-11.5-11.5z" />
          </svg>
        </a>
        <a
          href={portfolio.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.024-3.037-1.851-3.037-1.853 0-2.136 1.445-2.136 2.938v5.668h-3.554V9h3.414v1.561h.05c.476-.9 1.637-1.848 3.368-1.848 3.601 0 4.267 2.37 4.267 5.452v6.287zM5.337 7.433c-1.144 0-2.067-.925-2.067-2.067 0-1.144.923-2.067 2.067-2.067 1.142 0 2.065.923 2.065 2.067 0 1.142-.923 2.067-2.065 2.067zM6.814 20.452H3.861V9h2.953v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.726v20.548C0 23.226.792 24 1.771 24h20.451C23.208 24 24 23.226 24 22.274V1.726C24 .774 23.208 0 22.225 0z" />
          </svg>
        </a>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(portfolio.email)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Email via Gmail"
          title={`Email ${portfolio.email}`}
          className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12 12.713l11.985-7.713H0L12 12.713zM12 14.713l-12-7.713V20c0 .552.447 1 1 1h22c.553 0 1-.448 1-1V7l-12 7.713z" />
          </svg>
        </a>
      </div>
    </section>
  );
}
