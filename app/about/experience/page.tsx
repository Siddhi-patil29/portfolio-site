import type { Metadata } from "next";
import ExperienceSection from "@/components/about/ExperienceSection";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Chronological internship and technical experience timeline of Siddhi Dattatray Patil.",
};

export default function AboutExperiencePage() {
  return <ExperienceSection />;
}
