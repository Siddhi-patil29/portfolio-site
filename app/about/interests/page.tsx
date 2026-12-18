import type { Metadata } from "next";
import InterestsSection from "@/components/about/InterestsSection";

export const metadata: Metadata = {
  title: "Interests",
  description:
    "Automotive R&D, Mechanical Design, CAD/CAM, HVAC&R, EV Technology, and Renewable Energy focus areas.",
};

export default function AboutInterestsPage() {
  return <InterestsSection />;
}
