import type { Metadata } from "next";
import Achievements from "@/components/Achievements";

export const metadata: Metadata = {
  title: "Extra-curricular & Sports",
  description:
    "U-19 Girls State-Level Cricket State Runner-Up (2nd Place), DSO Cricket Captain, division-level athletics, and marathon participation.",
};

export default function ExtraCurricularPage() {
  return <Achievements />;
}
