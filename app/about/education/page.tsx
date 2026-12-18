import type { Metadata } from "next";
import EducationSection from "@/components/about/EducationSection";

export const metadata: Metadata = {
  title: "Education",
  description:
    "B.Tech Mechanical Engineering at KBTCOE (SPPU, 2025–2029) with 9.05/10 first-year CGPA and previous academic credentials.",
};

export default function AboutEducationPage() {
  return <EducationSection />;
}
