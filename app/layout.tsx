import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Siddhi Dattatray Patil | Mechanical Engineering Portfolio",
  description:
    "Portfolio of Siddhi Dattatray Patil — B.Tech Mechanical Engineering student at KBTCOE, Nashik interested in mechanical design, renewable energy, EV technology, and Arduino automation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased bg-white dark:bg-gray-900">
      <body className="min-h-full flex flex-col text-gray-900 dark:text-gray-100">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
