"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/LanguageProvider";
import type { GoogleReview } from "@/types";
import { GoogleReviewCard } from "./GoogleReviewCard";

interface GoogleReviewCarouselProps {
  reviews: GoogleReview[];
}

/**
 * Responsive animated Google Review carousel:
 * - Desktop (lg+): 3 visible cards
 * - Tablet (md): 2 visible cards
 * - Mobile (<md): 1 visible card
 * Supports auto-advance, pause on hover/focus/interaction, swipe gestures, and keyboard navigation.
 */
export function GoogleReviewCarousel({ reviews }: GoogleReviewCarouselProps) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [perView, setPerView] = useState(1);
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const updatePerView = () => {
      const width = window.innerWidth;
      if (width >= 1024) setPerView(3);
      else if (width >= 768) setPerView(2);
      else setPerView(1);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView, { passive: true });
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const total = reviews.length;
  const visibleCount = Math.min(perView, total);
  const canSlide = total > visibleCount;

  const shiftBy = useCallback(
    (delta: number) => {
      if (!canSlide) return;
      setDirection(delta >= 0 ? 1 : -1);
      setStartIndex((prev) => ((prev + delta) % total + total) % total);
    },
    [canSlide, total]
  );

  useEffect(() => {
    if (!canSlide || paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      shiftBy(1);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [canSlide, paused, prefersReduced, shiftBy]);

  if (total === 0) return null;

  const visibleReviews: GoogleReview[] = [];
  for (let i = 0; i < visibleCount; i++) {
    visibleReviews.push(reviews[(startIndex + i) % total]);
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative"
      aria-roledescription="carousel"
      aria-label={t.home.reviews.title}
    >
      <div className="overflow-hidden py-1">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${startIndex}-${visibleCount}`}
            custom={direction}
            initial={
              prefersReduced ? { opacity: 0 } : { opacity: 0, x: direction * 36 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, x: direction * -36 }
            }
            transition={{ duration: 0.34, ease: MOTION_EASE }}
            drag={canSlide ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={(_e, info) => {
              if (info.offset.x < -55) shiftBy(1);
              else if (info.offset.x > 55) shiftBy(-1);
            }}
            className={cn(
              "grid touch-pan-y gap-5 sm:gap-6",
              visibleCount === 3
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                : visibleCount === 2
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1"
            )}
          >
            {visibleReviews.map((review) => (
              <GoogleReviewCard key={review.id} review={review} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {canSlide && (
        <div className="mt-7 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-0.5" role="tablist">
            {reviews.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === startIndex}
                aria-label={t.home.reviews.goToReviewAria.replace(
                  "{index}",
                  String(idx + 1)
                )}
                onClick={() => {
                  setDirection(idx > startIndex ? 1 : -1);
                  setStartIndex(idx);
                }}
                className="group inline-flex min-h-9 cursor-pointer items-center justify-center px-1"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300",
                    idx === startIndex
                      ? "w-7 bg-[var(--brand-primary)]"
                      : "w-2 bg-[var(--border-strong)] group-hover:bg-[var(--brand-primary)]/60"
                  )}
                />
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => shiftBy(-1)}
              aria-label={t.home.reviews.prevReviewAria}
              className="group inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs transition-all hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] active:scale-95"
            >
              <ChevronLeft
                className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => shiftBy(1)}
              aria-label={t.home.reviews.nextReviewAria}
              className="group inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs transition-all hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] active:scale-95"
            >
              <ChevronRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
