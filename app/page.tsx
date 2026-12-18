import StudioBackdrop from "@/components/StudioBackdrop";
import Hero from "@/components/Hero";
import HomeOverview from "@/components/HomeOverview";

export default function HomePage() {
  return (
    <div className="relative overflow-x-clip">
      <StudioBackdrop />
      <Hero />
      <HomeOverview />
    </div>
  );
}
