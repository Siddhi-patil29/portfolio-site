import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Siddhi Dattatray Patil for mechanical engineering internships, CAD/HVAC&R collaborations, or student chapter initiatives.",
};

export default function ContactPage() {
  return <Contact />;
}
