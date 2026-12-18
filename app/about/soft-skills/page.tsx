import type { Metadata } from "next";
import SoftSkillsSection from "@/components/about/SoftSkillsSection";

export const metadata: Metadata = {
  title: "Soft Skills",
  description:
    "Leadership, communication, public speaking, team coordination, and event management skills of Siddhi Dattatray Patil.",
};

export default function AboutSoftSkillsPage() {
  return <SoftSkillsSection />;
}
