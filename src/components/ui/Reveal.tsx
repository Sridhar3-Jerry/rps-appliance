"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: 0.5, delay, ease: MOTION_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
