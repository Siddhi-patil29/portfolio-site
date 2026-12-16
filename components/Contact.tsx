"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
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
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text?: string;
    unconfigured?: boolean;
  }>({ type: "idle" });
  const [copied, setCopied] = useState(false);

  const gmailBaseUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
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
          message: cleanMessage,
          website,
          loadedAt: loadedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        unconfigured?: boolean;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Unable to send message right now. Please try emailing directly.",
          unconfigured: Boolean(data.unconfigured),
        });
        return;
      }

      setStatus({
        type: "success",
        text: "Your message has been delivered successfully. Thank you for reaching out!",
      });
      setName("");
      setEmail("");
      setMessage("");
      loadedAtRef.current = Date.now();
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending message. Please check your connection or email directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 px-4 sm:px-6 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
            09 · Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Have an Engineering Idea? Let&apos;s Build Something Meaningful.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
            Available for mechanical engineering internships, automotive/HVAC&amp;R projects, AI collaborations, and student initiatives.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Card */}
          <div className="lg:col-span-5 studio-card rounded-3xl p-6 sm:p-8 space-y-5">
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
                    className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-[var(--accent)] text-white hover:opacity-90 transition"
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
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--accent)] text-white hover:opacity-90 transition"
              >
                <Download size={12} /> Resume PDF
              </a>
            </div>
          </div>

          {/* Real Serverless Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 studio-card rounded-3xl p-6 sm:p-8 grid gap-5"
          >
            {/* Spam honeypot (hidden from users) */}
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
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--accent)] text-white text-sm font-medium hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed"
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
                className="rounded-2xl bg-red-600/10 border border-red-600/30 p-4 space-y-2 text-sm text-red-800 dark:text-red-300"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
                {status.unconfigured && (
                  <p className="text-xs pl-7">
                    Direct fallback:{" "}
                    <a
                      href={gmailBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-medium"
                    >
                      Compose in Gmail
                    </a>{" "}
                    or email{" "}
                    <a
                      href={`mailto:${profile.email}`}
                      className="underline font-medium"
                    >
                      {profile.email}
                    </a>
                    .
                  </p>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
