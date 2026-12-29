"use client";

import { motion, useReducedMotion, type TargetAndTransition } from "framer-motion";
import type { ReactNode } from "react";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type AnimatedIconVariant =
  | "fan"
  | "airflow"
  | "snowflake"
  | "cooling"
  | "drum"
  | "ring"
  | "bounce"
  | "pulse"
  | "envelope"
  | "pin"
  | "headset"
  | "wrench"
  | "truck"
  | "calendar"
  | "check"
  | "shield"
  | "star"
  | "quote"
  | "nudge"
  | "none";

interface AnimatedIconProps {
  children: ReactNode;
  variant?: AnimatedIconVariant;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  colorClass?: string;
  duration?: number;
  delay?: number;
  hover?: boolean;
  glow?: boolean;
  continuous?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AnimatedIconProps["size"]>, string> = {
  xs: "h-4 w-4",
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
  xl: "h-10 w-10",
};

function getHoverAnimation(variant: AnimatedIconVariant): TargetAndTransition {
  switch (variant) {
    case "fan":
    case "drum":
      return { rotate: 180, scale: 1.08 };
    case "snowflake":
      return { rotate: 90, scale: 1.08 };
    case "airflow":
      return { x: [0, 3, -1, 0], scale: 1.05 };
    case "cooling":
      return { y: [0, -2, 0], scale: 1.08 };
    case "ring":
      return { rotate: [0, -14, 14, -10, 10, 0] };
    case "bounce":
    case "pin":
      return { y: [0, -4, 0], scale: 1.05 };
    case "pulse":
      return { scale: [1, 1.14, 1] };
    case "envelope":
      return { rotate: [-4, 4, 0], y: -2 };
    case "headset":
      return { rotate: [-8, 8, -4, 0] };
    case "wrench":
      return { rotate: [0, -22, 10, 0] };
    case "truck":
      return { x: [0, 4, 0] };
    case "calendar":
      return { scale: [1, 1.12, 1], y: -1 };
    case "check":
      return { scale: [1, 1.18, 1] };
    case "shield":
      return { scale: 1.1, y: -1 };
    case "star":
      return { rotate: 14, scale: 1.14 };
    case "quote":
      return { scale: 1.08, rotate: -4 };
    case "nudge":
      return { x: 3 };
    default:
      return { scale: 1.05 };
  }
}

function getContinuousAnimation(
  variant: AnimatedIconVariant,
  duration: number
): { animate: TargetAndTransition; transition: Record<string, unknown> } | null {
  switch (variant) {
    case "fan":
    case "drum":
      return {
        animate: { rotate: 360 },
        transition: { duration: duration || 8, repeat: Infinity, ease: "linear" },
      };
    case "snowflake":
      return {
        animate: { rotate: [0, 360] },
        transition: { duration: duration || 18, repeat: Infinity, ease: "linear" },
      };
    case "airflow":
      return {
        animate: { x: [-1.5, 2, -1.5] },
        transition: {
          duration: duration || 3.4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };
    case "cooling":
      return {
        animate: { scale: [1, 1.08, 1], opacity: [0.9, 1, 0.9] },
        transition: {
          duration: duration || 3.2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };
    case "pin":
      return {
        animate: { y: [0, -3, 0] },
        transition: {
          duration: duration || 3.2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };
    case "truck":
      return {
        animate: { x: [-1.5, 1.5, -1.5] },
        transition: {
          duration: duration || 3,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };
    default:
      return null;
  }
}

/**
 * Reusable icon animation wrapper for appliance, contact, service, and UI icons.
 * Respects prefers-reduced-motion and avoids unnecessary continuous animations by default.
 */
export function AnimatedIcon({
  children,
  variant = "none",
  size,
  colorClass,
  duration = 0,
  delay = 0,
  hover = true,
  glow = false,
  continuous = false,
  className,
}: AnimatedIconProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced || variant === "none") {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center",
          size && SIZE_CLASSES[size],
          colorClass,
          glow && "drop-shadow-[0_0_8px_rgba(14,165,233,0.45)]",
          className
        )}
      >
        {children}
      </span>
    );
  }

  const continuousConfig = continuous
    ? getContinuousAnimation(variant, duration)
    : null;

  return (
    <motion.span
      initial={{ opacity: 0.75, scale: 0.86 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={MOTION_VIEWPORT}
      animate={continuousConfig?.animate}
      whileHover={hover ? getHoverAnimation(variant) : undefined}
      whileTap={hover ? { scale: 0.92 } : undefined}
      transition={
        continuousConfig?.transition
          ? continuousConfig.transition
          : {
              duration: duration || 0.42,
              delay,
              ease: MOTION_EASE,
            }
      }
      className={cn(
        "inline-flex shrink-0 items-center justify-center will-change-transform",
        size && SIZE_CLASSES[size],
        colorClass,
        glow && "drop-shadow-[0_0_10px_rgba(56,189,248,0.45)]",
        className
      )}
    >
      {children}
    </motion.span>
  );
}
