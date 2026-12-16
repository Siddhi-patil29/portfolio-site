# Siddhi Dattatray Patil — Mechanical Engineering Portfolio

Personal portfolio of **Siddhi Dattatray Patil**, B.Tech Mechanical Engineering student at KBTCOE, Nashik (Savitribai Phule Pune University) and President-Elect at the ISHRAE Student Chapter, KBTCOE. Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, **Framer Motion**, and **lucide-react**.

## Live Portfolio
- **Vercel URL:** https://siddhipatilportfolio.vercel.app/

## Highlights & Sections
- **Light & Dark Studio Theme:** Instant toggle with `localStorage` persistence and device preference detection.
- **Automotive 3D Hero Showcase:** Interactive Three.js ventilated brake disc rotor & 6-piston navy caliper studio assembly.
- **About & Skills:** Mechanical engineering foundation, AutoCAD 2D/3D, CAD/CAM, HVAC&R, C/C++, Python, Generative AI, and Prompt Engineering.
- **Projects:** EngineerReady AI, Solar EV Battery Swapping System (SIH 2026), CopyCraft AI, Nashik ClimateCare SEO, UGC AdCraft AI, OpenCV + MediaPipe Gesture Control, Arduino Rain-Sensor Clothesline, and Energy Guard.
- **Sports, Leadership & Credentials:** U-19 State-Level Girls Cricket (State 2nd Place, 2024), ISHRAE President-Elect, MESA Secretary, Team Forge, SAE TIFAN & Team AGROWARRIORS, plus verified certifications (Coursera Computational Fluid Mechanics, Unstop, Google Cloud, SourceCAD AutoCAD, MathWorks MATLAB Onramp, HeatSpring, YALI, Simplilearn, IIT Bombay Python, ASME, ISHRAE).
- **Resume & Contact:** Built-in PDF resume viewer/download (`public/resume.pdf`) and serverless contact API (`app/api/contact/route.ts`) with validation, spam protection, and pre-filled Gmail/email fallback.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run lint
npm run build
npm start
```

## Contact Form Email Delivery (Vercel Environment Variables)
In Vercel **Project Settings → Environment Variables**, configure one of the following to enable automatic server-side email delivery:
- `FORMSPREE_ENDPOINT`
- `RESEND_API_KEY` *(plus optional `CONTACT_TO_EMAIL`)*
- `WEB3FORMS_ACCESS_KEY`

## Customisation
All portfolio content, links, projects, and credentials are managed in [`data/portfolio.ts`](data/portfolio.ts).
