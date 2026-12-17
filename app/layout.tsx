import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://siddhipatilportfolio.vercel.app"),
  title: "Siddhi Dattatray Patil | B.Tech Mechanical Engineer",
  description:
    "Portfolio of Siddhi Dattatray Patil — B.Tech Mechanical Engineering student at KBTCOE, Nashik and President-Elect at ISHRAE Student Chapter. Focused on mechanical design, automotive engineering, HVAC&R, CAD/CAM, and AI technology.",
  alternates: {
    canonical: "https://siddhipatilportfolio.vercel.app/",
  },
  keywords: [
    "Siddhi Dattatray Patil",
    "Siddhi Patil",
    "Mechanical Engineering Portfolio",
    "KBTCOE Nashik",
    "ISHRAE Student Chapter",
    "Solar EV Battery Swapping",
    "EngineerReady AI",
    "CopyCraft AI",
  ],
  openGraph: {
    title: "Siddhi Dattatray Patil | B.Tech Mechanical Engineer",
    description:
      "Engineering Ideas Into Real-World Possibilities. Mechanical Engineering, Automotive R&D, HVAC&R, AI applications, and state-level cricket.",
    url: "https://siddhipatilportfolio.vercel.app/",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var mode = (saved === 'pure' || saved === 'warm' || saved === 'dark') ? saved : 'pure';
    document.documentElement.setAttribute('data-theme', mode);
    if (mode === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    var played = sessionStorage.getItem('portfolio-intro-played') === '1';
    var motionOff = localStorage.getItem('portfolio-motion') === 'off';
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!played && !motionOff && !reduced) {
      document.documentElement.setAttribute('data-intro-pending', '1');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="pure"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col selection:bg-[#0f2744]/15 dark:selection:bg-[#7ba6d6]/30">
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
