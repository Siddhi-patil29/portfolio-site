import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Work & Projects",
  description:
    "Mechanical engineering, solar EV battery swapping, Arduino hardware, OpenCV gesture control, and AI builds by Siddhi Dattatray Patil.",
};

export default function WorkPage() {
  return <Projects />;
}
