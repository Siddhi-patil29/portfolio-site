"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ContactViewport } from "./three/DynamicViewports";

export default function Contact() {
  const { profile } = portfolio;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const gmailBaseUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}`;

  const gmailComposeUrl = `${gmailBaseUrl}&su=${encodeURIComponent(
    `Portfolio Inquiry from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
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
    window.open(`mailto:${profile.email}?subject=${subject}&body=${body}`, "_self");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 bg-[#0a0e16] border-t border-slate-800/70 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          className="text-center max-w-3xl mx-auto space-y-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-sky-400 font-semibold">
            09 · Collaboration &amp; Opportunities
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Have an Engineering Idea? Let&apos;s Build Something Meaningful.
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Open to engineering internships, automotive/HVAC&amp;R projects, AI collaborations, and student technical initiatives.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Converging Collaborative 3D Gears + Direct Contact Details */}
          <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
            <div className="h-[260px] rounded-3xl glass-panel overflow-hidden relative">
              <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#07090d]/85 border border-slate-700/60 text-[11px] uppercase tracking-wider text-sky-300">
                Collaborative Gear Mesh · 3D
              </div>
              <ContactViewport />
            </div>

            <div className="glass-panel rounded-3xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-sky-400 mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-medium text-slate-100 hover:text-sky-300 break-all"
                  >
                    {profile.email}
                  </a>
                  <div className="flex flex-wrap gap-2 mt-2.5">
                    <a
                      href={gmailBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md bg-sky-500/15 text-sky-300 border border-sky-400/25 hover:bg-sky-500/25 transition"
                    >
                      Open in Gmail <ExternalLink size={12} />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-700 text-slate-300 hover:bg-slate-800 transition"
                    >
                      {copied ? (
                        <>
                          Copied <Check size={12} className="text-emerald-400" />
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

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sky-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Phone
                  </p>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="text-sm font-medium text-slate-100 hover:text-sky-300"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-medium text-slate-100">
                    {profile.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#0b1018] border border-slate-700 text-slate-200 hover:border-sky-400/50 transition"
                >
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#0b1018] border border-slate-700 text-slate-200 hover:border-sky-400/50 transition"
                >
                  GitHub
                </a>
                <a
                  href={profile.resumeUrl}
                  download="Siddhi_Patil_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-sky-500/15 border border-sky-400/35 text-sky-300 hover:bg-sky-500/25 transition"
                >
                  <Download size={12} /> Resume PDF
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 grid gap-5 content-start"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Your Name
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Recruiter / Collaborator Name"
                className="w-full rounded-xl border border-slate-700 bg-[#0b1018] px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Your Email
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@company.com"
                className="w-full rounded-xl border border-slate-700 bg-[#0b1018] px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="Share details about an internship, engineering challenge, or project..."
                className="w-full rounded-xl border border-slate-700 bg-[#0b1018] px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-sky-500 text-slate-950 font-semibold text-sm hover:bg-sky-400 transition shadow-lg shadow-sky-500/20"
            >
              Send Message <Send size={16} />
            </button>

            {submitted && (
              <div className="rounded-2xl bg-[#0b1018] border border-emerald-500/30 p-4 text-center space-y-2">
                <p className="text-xs sm:text-sm text-emerald-300">
                  If your default email client didn&apos;t open automatically, send directly via Gmail:
                </p>
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-medium hover:bg-sky-500/25 transition"
                >
                  Open Pre-filled Gmail Compose <ExternalLink size={13} />
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
