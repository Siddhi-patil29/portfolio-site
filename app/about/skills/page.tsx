import type { Metadata } from "next";
import TechnicalSkillsSection from "@/components/about/TechnicalSkillsSection";

export const metadata: Metadata = {
  title: "Technical Skills",
  description:
    "Interactive technical skills across Mechanical Engineering, CAD/CAM, AutoCAD, MATLAB, Python, C/C++, Generative AI, and HVAC&R.",
};

export default function AboutSkillsPage() {
  return <TechnicalSkillsSection />;
}
