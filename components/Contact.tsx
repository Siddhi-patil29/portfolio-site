"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const gmailBaseUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    portfolio.email
  )}`;

  const gmailComposeUrl = `${gmailBaseUrl}&su=${encodeURIComponent(
    `Portfolio Inquiry from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.open(
      `mailto:${portfolio.email}?subject=${subject}&body=${body}`,
      "_self"
    );
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800/60 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-4 text-primary dark:text-blue-300"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Contact Me
        </motion.h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-10 max-w-xl mx-auto">
          Feel free to reach out for internships, engineering projects, or collaboration opportunities.
        </p>

        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary dark:text-blue-300 mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${portfolio.email}`}
                    className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:underline break-all"
                  >
                    {portfolio.email}
                  </a>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <a
                      href={gmailBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md bg-primary/10 dark:bg-blue-900/40 text-primary dark:text-blue-200 hover:bg-primary/20 transition"
                    >
                      Open in Gmail <ExternalLink size={12} />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      {copied ? (
                        <>
                          Copied <Check size={12} className="text-green-600" />
                        </>
                      ) : (
                        <>
                          Copy <Copy size={12} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {portfolio.phone && (
              <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary dark:text-blue-300 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Phone
                    </p>
                    <a
                      href={`tel:${portfolio.phone.replace(/\s+/g, "")}`}
                      className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:underline"
                    >
                      {portfolio.phone}
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary dark:text-blue-300 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Location
                  </p>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    {portfolio.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-3 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 grid gap-5"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-blue-400"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-blue-400"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-blue-400"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 dark:bg-blue-700 dark:hover:bg-blue-600 transition"
            >
              Send Message <Send className="ml-2" size={18} />
            </button>

            {submitted && (
              <div className="text-sm text-green-700 dark:text-green-400 text-center space-y-2">
                <p>
                  If your desktop email app did not open automatically, send it directly in your browser:
                </p>
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 dark:bg-blue-900/40 text-primary dark:text-blue-200 font-medium hover:bg-primary/20 transition"
                >
                  Open in Gmail <ExternalLink size={14} />
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
