"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const { profile } = portfolio;
  const loadedAtRef = useRef<number>(0);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text?: string;
    fallbackRequired?: boolean;
  }>({ type: "idle" });
  const [copied, setCopied] = useState(false);

  const gmailBaseUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}`;

  const prefilledSubject = encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
  );
  const prefilledBody = encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\nSubject: ${subject.trim()}\n\nMessage:\n${message.trim()}`
  );
  const prefilledMailto = `mailto:${profile.email}?subject=${prefilledSubject}&body=${prefilledBody}`;
  const prefilledGmail = `${gmailBaseUrl}&su=${prefilledSubject}&body=${prefilledBody}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setStatus({
        type: "error",
        text: "Please enter your name (at least 2 characters).",
      });
      return;
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }
    if (cleanSubject.length < 2) {
      setStatus({
        type: "error",
        text: "Please enter a subject (at least 2 characters).",
      });
      return;
    }
    if (cleanMessage.length < 10) {
      setStatus({
        type: "error",
        text: "Please enter a message of at least 10 characters.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          website,
          loadedAt: loadedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fallbackRequired?: boolean;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "We could not complete email delivery right now. Please try again or use the direct email option below.",
          fallbackRequired: Boolean(data.fallbackRequired),
        });
        return;
      }

      setStatus({
        type: "success",
        text: "Your message has been sent successfully. Thank you for reaching out!",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      loadedAtRef.current = Date.now();
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending message. You can send your pre-filled message directly via Gmail or your email app below.",
        fallbackRequired: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          className="max-w-3xl space-y-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
            Contact &amp; Collaboration
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-heading)]">
            Have an Engineering Idea? Let&apos;s Connect.
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Available for mechanical engineering internships, automotive and
            HVAC&amp;R projects, AI collaborations, and student chapter initiatives.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-5 studio-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[var(--accent)] mt-0.5 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] break-all"
                >
                  {profile.email}
                </a>
                <div className="flex flex-wrap gap-2 mt-2.5">
                  <a
                    href={gmailBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-[var(--btn-primary-bg)] text-white hover:opacity-90 transition"
                  >
                    Open in Gmail <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
                  >
                    {copied ? (
                      <>
                        Copied <Check size={12} className="text-emerald-600" />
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
              <Phone className="w-5 h-5 text-[var(--accent)] mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Phone
                </p>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[var(--accent)] mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Location
                </p>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {profile.location}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-hairline)]">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-[var(--border-hairline)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
              >
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-[var(--border-hairline)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition"
              >
                GitHub
              </a>
              <a
                href={profile.resumeUrl}
                download="Siddhi_Patil_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--btn-primary-bg)] text-white hover:opacity-90 transition"
              >
                <Download size={12} /> Resume PDF
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.08 }}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 studio-card rounded-3xl p-6 sm:p-8 grid gap-5"
          >
            {/* Spam honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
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
                disabled={submitting}
                placeholder="Recruiter or Collaborator Name"
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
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
                disabled={submitting}
                placeholder="name@company.com"
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
              >
                Subject
              </label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                disabled={submitting}
                placeholder="Internship Inquiry, Engineering Project, or Collaboration"
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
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
                disabled={submitting}
                placeholder="Share details about an internship, engineering role, or collaboration..."
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] disabled:opacity-60"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--btn-primary-bg)] text-white text-sm font-medium hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>

            {status.type === "success" && (
              <div
                role="status"
                className="rounded-2xl bg-emerald-600/10 border border-emerald-600/30 p-4 flex items-start gap-2.5 text-sm text-emerald-800 dark:text-emerald-300"
              >
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                <span>{status.text}</span>
              </div>
            )}

            {status.type === "error" && (
              <div
                role="alert"
                className="rounded-2xl bg-[var(--bg-muted)] border border-[var(--border-hairline)] p-4 space-y-3 text-sm text-[var(--text-primary)]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    size={18}
                    className="shrink-0 mt-0.5 text-[var(--accent)]"
                  />
                  <span>{status.text}</span>
                </div>
                {status.fallbackRequired && (
                  <div className="flex flex-wrap gap-2 pl-7">
                    <a
                      href={prefilledGmail}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--btn-primary-bg)] text-white text-xs font-medium hover:opacity-90 transition"
                    >
                      Send via Gmail <ExternalLink size={12} />
                    </a>
                    <a
                      href={prefilledMailto}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition"
                    >
                      Open Email App <Mail size={12} />
                    </a>
                  </div>
                )}
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
