"use client";

import { motion } from "framer-motion";
import { useCallback, type MouseEvent, type ReactNode } from "react";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

function hasCustomBgClass(classes?: string): boolean {
  if (!classes) return false;
  return /\bbg-/.test(classes);
}

interface GlowingBorderProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  radius?: string;
  active?: boolean;
  darkSurface?: boolean;
  hoverLift?: boolean;
}

/**
 * Reusable traveling-light border wrapper using pure GPU-friendly CSS conic gradients.
 * Applies `innerClassName` directly to the parent of `children` so flex/grid/divide
 * layouts behave identically to a plain container.
 */
export function GlowingBorder({
  children,
  className,
  innerClassName,
  radius = "1.5rem",
  active = false,
  darkSurface = false,
  hoverLift = true,
}: GlowingBorderProps) {
  const defaultBg = darkSurface ? "bg-[#082356]" : "bg-[var(--bg-card)]";

  return (
    <div
      style={{ ["--card-radius" as string]: radius }}
      className={cn(
        "glow-border-shell",
        active && "glow-border-shell-active",
        darkSurface && "glow-border-dark",
        hoverLift && "hover:-translate-y-1",
        className
      )}
    >
      <div
        className={cn(
          "spotlight-inner h-full w-full",
          !hasCustomBgClass(innerClassName) && defaultBg,
          innerClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  radius?: string;
  darkSurface?: boolean;
  active?: boolean;
  hoverLift?: boolean;
}

/**
 * Mouse-position spotlight card with animated lighting border.
 * Updates CSS custom properties directly on pointermove — zero React re-renders.
 * Applies `innerClassName` directly to the parent of `children` so grid/flex/divide
 * layouts work without an extra wrapper breaking column or row alignment.
 */
export function SpotlightCard({
  children,
  className,
  innerClassName,
  radius = "1.5rem",
  darkSurface = false,
  active = false,
  hoverLift = true,
}: SpotlightCardProps) {
  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--spot-x", `${x}px`);
    event.currentTarget.style.setProperty("--spot-y", `${y}px`);
  }, []);

  const defaultBg = darkSurface ? "bg-[#082356]" : "bg-[var(--bg-card)]";

  return (
    <div
      style={{ ["--card-radius" as string]: radius }}
      onMouseMove={handleMouseMove}
      className={cn(
        "glow-border-shell",
        active && "glow-border-shell-active",
        darkSurface && "glow-border-dark",
        hoverLift && "hover:-translate-y-1",
        className
      )}
    >
      <div
        className={cn(
          "spotlight-inner h-full w-full",
          !hasCustomBgClass(innerClassName) && defaultBg,
          innerClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}

interface AnimatedCardProps extends SpotlightCardProps {
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
}

/**
 * Premium card combining scroll-triggered entrance, animated lighting border,
 * and desktop mouse-position spotlight glow.
 */
export function AnimatedCard({
  children,
  delay = 0,
  direction = "up",
  className,
  innerClassName,
  radius = "1.5rem",
  darkSurface = false,
  active = false,
  hoverLift = true,
}: AnimatedCardProps) {
  const initial =
    direction === "left"
      ? { opacity: 0, x: -20 }
      : direction === "right"
        ? { opacity: 0, x: 20 }
        : direction === "scale"
          ? { opacity: 0, scale: 0.96 }
          : { opacity: 0, y: 20 };

  const animateTo =
    direction === "left" || direction === "right"
      ? { opacity: 1, x: 0 }
      : direction === "scale"
        ? { opacity: 1, scale: 1 }
        : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animateTo}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: 0.48, delay, ease: MOTION_EASE }}
      className={cn("h-full", className)}
    >
      <SpotlightCard
        radius={radius}
        darkSurface={darkSurface}
        active={active}
        hoverLift={hoverLift}
        className="h-full"
        innerClassName={innerClassName}
      >
        {children}
      </SpotlightCard>
    </motion.div>
  );
}
