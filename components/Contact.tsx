"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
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
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${portfolio.email}`}
                    className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:underline break-all"
                  >
                    {portfolio.email}
                  </a>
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
              <p className="text-sm text-green-700 dark:text-green-400 text-center">
                Your email app should open with this message pre-filled. You can also email{" "}
                <a href={`mailto:${portfolio.email}`} className="underline">
                  {portfolio.email}
                </a>{" "}
                directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
