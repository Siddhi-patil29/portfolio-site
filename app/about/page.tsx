import type { Metadata } from "next";
import OverviewSection from "@/components/about/OverviewSection";

export const metadata: Metadata = {
  title: "About — Overview",
  description:
    "Mechanical engineering overview, formal portrait, and academic profile (9.05 CGPA) of Siddhi Dattatray Patil at KBTCOE, Nashik.",
};

export default function AboutOverviewPage() {
  return <OverviewSection />;
}
