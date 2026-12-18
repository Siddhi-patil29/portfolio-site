import AboutSubNav from "@/components/about/AboutSubNav";

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative z-10">
      <AboutSubNav />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {children}
      </div>
    </div>
  );
}
