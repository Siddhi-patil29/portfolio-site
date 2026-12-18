import type { Metadata } from "next";
import Leadership from "@/components/Leadership";

export const metadata: Metadata = {
  title: "Co-curricular & Leadership",
  description:
    "ISHRAE Student Chapter President-Elect, MESA Secretary, SIH 2026 Team Sustainable, SAE TIFAN, and industrial plant visits by Siddhi Dattatray Patil.",
};

export default function CoCurricularPage() {
  return <Leadership />;
}
