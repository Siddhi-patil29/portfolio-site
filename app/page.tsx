import CinematicIntroOverlay from "@/components/intro/CinematicIntroOverlay";
import StudioBackdrop from "@/components/StudioBackdrop";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechnicalInterests from "@/components/TechnicalInterests";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Leadership from "@/components/Leadership";
import Certifications from "@/components/Certifications";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen">
      <CinematicIntroOverlay />
      <StudioBackdrop />
      <main className="flex-1">
        <Hero />
        <About />
        <TechnicalInterests />
        <Skills />
        <Projects />
        <Achievements />
        <Leadership />
        <Certifications />
        <Education />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
