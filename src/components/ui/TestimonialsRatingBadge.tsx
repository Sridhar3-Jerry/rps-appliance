"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  isReviewPreview,
  previewLabel,
  STATIC_TESTIMONIALS,
  getTestimonialsSummary,
} from "@/config/testimonials";
import { trackEvent } from "@/lib/analytics";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/LanguageProvider";
import { StarRating } from "@/components/ui/StarRating";

interface TestimonialsRatingBadgeProps {
  className?: string;
}

/**
 * Hero summary badge displaying the overall average star rating from published feedback. Smoothly scrolls to #testimonials.
 */
export function TestimonialsRatingBadge({
  className,
}: TestimonialsRatingBadgeProps) {
  const { t, locale } = useLanguage();
  const { averageRating, totalCount, displayCountLabel } =
    getTestimonialsSummary(STATIC_TESTIMONIALS);

  if (totalCount <= 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.48, delay: 0.14, ease: MOTION_EASE }}
      className={cn("w-full max-w-full sm:w-fit", className)}
    >
      <a
        href="#testimonials"
        onClick={() =>
          trackEvent("cta_click", { location: "hero_testimonials_badge" })
        }
        aria-label={isReviewPreview ? previewLabel[locale] : `${averageRating.toFixed(1)} ${t.home.testimonials.outOfLabel} (${displayCountLabel}) — ${t.home.testimonials.viewAllCta}`}
        className="glow-border-shell glow-border-shell-active group block [--card-radius:1rem] hover:-translate-y-0.5"
      >
        <div className="spotlight-inner flex items-center justify-between gap-2.5 rounded-[calc(1rem-1px)] bg-[var(--bg-card)] px-3 py-2.5 shadow-[var(--shadow-card)] sm:justify-start sm:gap-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="flex shrink-0 items-baseline gap-0.5">
              <span className="text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
                {averageRating.toFixed(1)}
              </span>
              <span className="text-[0.7rem] font-semibold text-[var(--text-muted)]">
                /5
              </span>
            </div>

            <div
              aria-hidden="true"
              className="h-7 w-px shrink-0 bg-[var(--border-subtle)]"
            />

            <div className="flex min-w-0 flex-col leading-tight">
              <StarRating rating={averageRating} size="sm" shine stagger />
              <span className="mt-0.5 text-[0.72rem] font-semibold leading-snug text-[var(--text-secondary)]">
                {isReviewPreview ? previewLabel[locale] : t.home.testimonials.reviewsCountLabel.replace(
                  "{count}",
                  displayCountLabel
                )}
              </span>
            </div>
          </div>

          <ChevronDown
            className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-[var(--brand-primary)]"
            aria-hidden="true"
          />
        </div>
      </a>
    </motion.div>
  );
}
