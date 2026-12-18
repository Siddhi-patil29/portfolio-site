"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { mounted, motionEnabled } = useTheme();

  if (!motionEnabled) {
    return <div className="min-h-[calc(100vh-140px)]">{children}</div>;
  }

  return (
    <motion.div
      key={pathname}
      initial={mounted ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-[calc(100vh-140px)]"
    >
      {children}
    </motion.div>
  );
}
