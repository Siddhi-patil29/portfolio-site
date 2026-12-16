import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
  loadedAt?: number;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages sent recently. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = (await req.json()) as ContactPayload;
    const name = (body.name ?? "").replace(/[\r\n]+/g, " ").trim();
    const email = (body.email ?? "").trim();
    const subject = (body.subject ?? "").replace(/[\r\n]+/g, " ").trim();
    const message = (body.message ?? "").trim();
    const honeypot = (body.website ?? "").trim();
    const loadedAt = typeof body.loadedAt === "number" ? body.loadedAt : 0;

    // Silent drop for automated spam bots triggering honeypot
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true });
    }

    if (loadedAt > 0 && Date.now() - loadedAt < 1200) {
      return NextResponse.json(
        { error: "Please wait a moment before sending your message." },
        { status: 400 }
      );
    }

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Please enter your name (between 2 and 120 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length > 160) {
      return NextResponse.json(
        { error: "Please keep the subject under 160 characters." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { error: "Please enter a message of at least 10 characters." },
        { status: 400 }
      );
    }

    const emailSubject = subject
      ? `${subject} — Portfolio Inquiry from ${name}`
      : `Portfolio Inquiry from ${name}`;

    const destinationEmail =
      process.env.CONTACT_TO_EMAIL || "patilsiddhi168@gmail.com";

    let attemptedProvider = false;

    // Option 1: Resend API (uses existing Vercel RESEND_API_KEY & CONTACT_TO_EMAIL)
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      attemptedProvider = true;
      const fromAddress =
        process.env.RESEND_FROM_EMAIL ||
        "Siddhi Patil Portfolio <onboarding@resend.dev>";
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromAddress,
            to: [destinationEmail],
            reply_to: email,
            subject: emailSubject,
            text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(Not specified)"}\n\nMessage:\n${message}`,
          }),
        });

        if (res.ok) {
          return NextResponse.json({ ok: true });
        }
        const errText = await res.text().catch(() => "");
        console.error(`Resend API failure (${res.status}):`, errText);
      } catch (err) {
        console.error("Resend request error:", err);
      }
    }

    // Option 2: Formspree endpoint (cascades cleanly if Resend failed)
    const formspreeUrl = (
      process.env.FORMSPREE_ENDPOINT ||
      process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ||
      ""
    ).trim();
    if (/^https?:\/\//i.test(formspreeUrl)) {
      attemptedProvider = true;
      try {
        const res = await fetch(formspreeUrl, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            subject: subject || "Portfolio Inquiry",
            message,
            _subject: emailSubject,
          }),
        });

        if (res.ok) {
          return NextResponse.json({ ok: true });
        }
        const errText = await res.text().catch(() => "");
        console.error(`Formspree failure (${res.status}):`, errText);
      } catch (err) {
        console.error("Formspree request error:", err);
      }
    }

    // Option 3: Web3Forms Access Key (cascades cleanly if prior providers failed)
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    if (web3Key) {
      attemptedProvider = true;
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3Key,
            name,
            email,
            subject: emailSubject,
            message,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          success?: boolean;
          message?: string;
        };
        if (res.ok && data.success) {
          return NextResponse.json({ ok: true });
        }
        console.error(`Web3Forms failure (${res.status}):`, data.message || "");
      } catch (err) {
        console.error("Web3Forms request error:", err);
      }
    }

    // Clean fallback notice without technical or "unavailable" wording
    return NextResponse.json(
      {
        fallbackRequired: true,
        error: attemptedProvider
          ? "We could not complete automated email delivery right now. Please try again or use the direct email button below."
          : "Please click below to send your pre-filled message directly via Gmail or your email app.",
      },
      { status: attemptedProvider ? 502 : 503 }
    );
  } catch {
    return NextResponse.json(
      {
        fallbackRequired: true,
        error:
          "Something went wrong while preparing your message. Please use the direct email options below.",
      },
      { status: 500 }
    );
  }
}
