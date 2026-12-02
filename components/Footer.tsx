"use client";

import { useSyncExternalStore } from "react";
import { portfolio } from "@/data/portfolio";
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

const emptySubscribe = () => () => {};

export default function Footer() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear().toString(),
    () => "2026"
  );

  return (
    <motion.footer
      className="bg-primary dark:bg-gray-950 text-gray-200 py-8 border-t border-gray-800"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          {portfolio.github && (
            <a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-blue-300 transition"
            >
              <Github className="w-5 h-5" />
            </a>
          )}
          {portfolio.linkedin && (
            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-blue-300 transition"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          )}
          {portfolio.email && (
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(portfolio.email)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email via Gmail"
              title={`Email ${portfolio.email}`}
              className="hover:text-blue-300 transition"
            >
              <Mail className="w-5 h-5" />
            </a>
          )}
        </div>
        <p className="text-sm text-gray-300">
          © {year} {portfolio.name}. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
}
