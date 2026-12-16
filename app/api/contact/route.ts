import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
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
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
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

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { error: "Please enter a message of at least 10 characters." },
        { status: 400 }
      );
    }

    const destinationEmail =
      process.env.CONTACT_TO_EMAIL || "patilsiddhi168@gmail.com";

    // Option 1: Resend API
    if (process.env.RESEND_API_KEY) {
      const fromAddress =
        process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [destinationEmail],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            fallbackRequired: true,
            error:
              "Direct message delivery could not be completed right now. You can send your pre-filled message directly via email below.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    }

    // Option 2: Formspree endpoint
    const formspreeUrl =
      process.env.FORMSPREE_ENDPOINT || process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    if (formspreeUrl) {
      const res = await fetch(formspreeUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Inquiry from ${name}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            fallbackRequired: true,
            error:
              "Direct message delivery could not be completed right now. You can send your pre-filled message directly via email below.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    }

    // Option 3: Web3Forms Access Key
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          name,
          email,
          message,
          subject: `Portfolio Inquiry from ${name}`,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !data.success) {
        return NextResponse.json(
          {
            fallbackRequired: true,
            error:
              "Direct message delivery could not be completed right now. You can send your pre-filled message directly via email below.",
          },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true });
    }

    // Graceful fallback notice without exposing env vars or internal configuration
    return NextResponse.json(
      {
        fallbackRequired: true,
        error:
          "Direct web delivery is temporarily unavailable. Click below to send your pre-filled message directly via Gmail or your email app.",
      },
      { status: 503 }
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
