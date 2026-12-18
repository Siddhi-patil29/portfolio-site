import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic profile, B.Tech Mechanical Engineering background (9.05 CGPA at KBTCOE), technical skills, soft skills, and internships of Siddhi Dattatray Patil.",
};

export default function AboutPage() {
  return <About />;
}
