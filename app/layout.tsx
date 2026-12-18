import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import CinematicIntroOverlay from "@/components/intro/CinematicIntroOverlay";

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Siddhi Dattatray Patil — Mechanical Engineering Portfolio",
    template: "%s | Siddhi Dattatray Patil",
  },
  description:
    "B.Tech Mechanical Engineering student at KBTCOE, Nashik & President-Elect of ISHRAE Student Chapter (2026–27). Exploring mechanical design, automotive systems, HVAC&R, CAD/CAM, and engineering innovation.",
  keywords: [
    "Siddhi Patil",
    "Siddhi Dattatray Patil",
    "Mechanical Engineering Portfolio",
    "KBTCOE Nashik",
    "ISHRAE Student Chapter",
    "AutoCAD",
    "MATLAB",
    "CFD",
    "Solar EV",
  ],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme = (saved === 'warm' || saved === 'dark' || saved === 'pure') ? saved : 'pure';
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    var played = sessionStorage.getItem('portfolio-intro-played') === '1';
    var motionOff = localStorage.getItem('portfolio-motion') === 'off';
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!played && !motionOff && !reducedMotion) {
      document.documentElement.setAttribute('data-intro-pending', '1');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'pure');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="pure" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${sansFont.variable} ${displayFont.variable} ${monoFont.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider>
          <CinematicIntroOverlay />
          <Navbar />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
