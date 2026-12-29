"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import type { ReactNode } from "react";
import {
  MOTION_EASE,
  MOTION_VIEWPORT,
  directionalRevealVariants,
  staggerContainer,
  staggerItem,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type Direction = keyof typeof directionalRevealVariants;

interface DirectionalRevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
}

export function DirectionalReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.52,
  className,
}: DirectionalRevealProps) {
  const variant = directionalRevealVariants[direction];

  return (
    <motion.div
      variants={variant}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerItem} className={cn(className)}>
      {children}
    </motion.div>
  );
}

/**
 * Thin scroll-linked reading progress line pinned inside the sticky header.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none h-[2px] w-full bg-gradient-to-r from-[#0d52c7] via-[#0284c7] to-[#25d366]"
    />
  );
}

/**
 * Lightweight, GPU-composited airflow ribbon lines inspired by AC cooling streams.
 */
export function AirflowBackground({
  className,
  subtle = false,
}: {
  className?: string;
  subtle?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <svg
        viewBox="0 0 1200 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className={cn(
          "h-full w-full",
          subtle ? "opacity-35 dark:opacity-25" : "opacity-55 dark:opacity-35",
          !prefersReduced && "animate-airflow-drift"
        )}
      >
        <path
          d="M-40 120 C 220 40, 420 210, 680 140 S 1020 40, 1260 110"
          stroke="url(#airflow-grad-1)"
          strokeWidth="1.5"
        />
        <path
          d="M-40 200 C 250 110, 470 290, 740 205 S 1040 115, 1260 185"
          stroke="url(#airflow-grad-2)"
          strokeWidth="1.2"
        />
        <path
          d="M-40 290 C 210 220, 480 375, 760 285 S 1040 215, 1260 275"
          stroke="url(#airflow-grad-1)"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <defs>
          <linearGradient
            id="airflow-grad-1"
            x1="0"
            y1="0"
            x2="1200"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0d52c7" stopOpacity="0" />
            <stop offset="38%" stopColor="#0d52c7" stopOpacity="0.28" />
            <stop offset="72%" stopColor="#0284c7" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="airflow-grad-2"
            x1="0"
            y1="0"
            x2="1200"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0" />
            <stop offset="45%" stopColor="#0284c7" stopOpacity="0.22" />
            <stop offset="80%" stopColor="#0d52c7" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0d52c7" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Interactive floating badge wrapper for subtle idle cooling buoyancy.
 */
export function FloatingBadge({
  children,
  className,
  offsetY = 6,
  duration = 5.5,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  offsetY?: number;
  duration?: number;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{ y: [0, -offsetY, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
