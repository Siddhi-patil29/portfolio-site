import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Siddhi Dattatray Patil | B.Tech Mechanical Engineer & 3D Portfolio",
  description:
    "Interactive 3D Mechanical Engineering portfolio of Siddhi Dattatray Patil — B.Tech Mechanical Engineering student at KBTCOE, Nashik & President-Elect at ISHRAE Student Chapter. Exploring automotive engineering, CAD/CAM, HVAC&R, renewable energy, AI, and leadership.",
  keywords: [
    "Siddhi Dattatray Patil",
    "Siddhi Patil",
    "Mechanical Engineering Portfolio",
    "KBTCOE Nashik",
    "ISHRAE Student Chapter",
    "Solar EV Battery Swapping",
    "CAD CAM",
    "HVAC&R",
    "EngineerReady AI",
    "CopyCraft AI",
  ],
  openGraph: {
    title: "Siddhi Dattatray Patil | Mechanical Engineering Portfolio",
    description:
      "Engineering Ideas Into Real-World Possibilities. Interactive 3D portfolio featuring mechanical design, HVAC&R, AI applications, leadership, and state-level cricket achievements.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full antialiased bg-[#07090d] text-slate-50">
      <body className="min-h-full flex flex-col bg-[#07090d] text-slate-50 selection:bg-sky-500/30 selection:text-sky-100">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
