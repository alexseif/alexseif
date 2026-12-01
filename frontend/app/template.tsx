"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith("/resume")) {
    return <div className="min-h-screen flex flex-col">{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
      className="min-h-screen flex flex-col"
    >
      {children}
    </motion.div>
  );
}
