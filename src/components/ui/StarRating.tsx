"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  shine?: boolean;
  stagger?: boolean;
  className?: string;
}

const STAR_SIZE: Record<NonNullable<StarRatingProps["size"]>, string> = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

/**
 * Accessible five-star rating visualization supporting accurate fractional fills,
 * staggered entrance reveals, and a subtle shine pulse.
 */
export function StarRating({
  rating,
  size = "md",
  shine = false,
  stagger = false,
  className,
}: StarRatingProps) {
  const prefersReduced = useReducedMotion();
  const clamped = Math.max(0, Math.min(5, rating));

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5",
        shine && !prefersReduced && "animate-star-shine",
        className
      )}
      role="img"
      aria-label={`${clamped.toFixed(1)} out of 5 stars`}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const fillPercent = Math.max(
          0,
          Math.min(100, (clamped - index) * 100)
        );
        return (
          <motion.span
            key={index}
            initial={
              stagger && !prefersReduced
                ? { opacity: 0, scale: 0.5, rotate: -18 }
                : false
            }
            whileInView={
              stagger && !prefersReduced
                ? { opacity: 1, scale: 1, rotate: 0 }
                : undefined
            }
            viewport={MOTION_VIEWPORT}
            transition={{
              duration: 0.34,
              delay: stagger ? index * 0.06 : 0,
              ease: MOTION_EASE,
            }}
            className={cn("relative inline-block", STAR_SIZE[size])}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="absolute inset-0 h-full w-full text-slate-300 dark:text-slate-600"
              fill="currentColor"
            >
              <path d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z" />
            </svg>
            {fillPercent > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className={cn("text-[#FBBC05]", STAR_SIZE[size])}
                  fill="currentColor"
                >
                  <path d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z" />
                </svg>
              </span>
            )}
          </motion.span>
        );
      })}
    </div>
  );
}
