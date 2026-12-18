import type { Metadata } from "next";
import Certifications from "@/components/Certifications";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Categorized mechanical engineering, AutoCAD, CFD, MATLAB, Solar Energy, Python, and AI certifications earned by Siddhi Dattatray Patil.",
};

export default function CertificationsPage() {
  return <Certifications />;
}
