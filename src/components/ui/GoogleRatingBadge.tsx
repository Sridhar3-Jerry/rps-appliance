"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { trackGoogleReviewClick } from "@/lib/analytics";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/LanguageProvider";
import type { GoogleReviewsData } from "@/types";
import { GoogleGIcon } from "@/components/ui/GoogleBrandMark";
import { StarRating } from "@/components/ui/StarRating";

interface GoogleRatingBadgeProps {
  data: GoogleReviewsData | null;
  className?: string;
}

/**
 * Prominent, policy-compliant Google rating badge for the homepage hero.
 * Renders `null` whenever genuine Google Business / Places data is unconfigured.
 */
export function GoogleRatingBadge({ data, className }: GoogleRatingBadgeProps) {
  const { t } = useLanguage();

  if (!data || data.totalReviewCount <= 0) {
    return null;
  }

  const targetHref = data.googleMapsUrl || "#google-reviews";
  const isExternal = Boolean(data.googleMapsUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.48, delay: 0.14, ease: MOTION_EASE }}
      className={cn("w-fit max-w-full", className)}
    >
      <a
        href={targetHref}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onClick={() => trackGoogleReviewClick("view")}
        className="glow-border-shell glow-border-shell-active block [--card-radius:1rem] hover:-translate-y-0.5"
      >
        <div className="spotlight-inner flex flex-wrap items-center gap-3 rounded-[calc(1rem-1px)] bg-[var(--bg-card)] px-3.5 py-2.5 shadow-[var(--shadow-card)] sm:px-4">
          <div className="flex items-center gap-2">
            <GoogleGIcon className="h-5 w-5" />
            <span className="text-base font-extrabold tracking-tight text-[var(--text-primary)]">
              {data.rating.toFixed(1)}
            </span>
          </div>

          <div className="flex flex-col leading-tight">
            <StarRating rating={data.rating} size="sm" shine stagger />
            <span className="mt-0.5 text-[0.72rem] font-semibold text-[var(--text-secondary)]">
              {t.home.reviews.reviewsCountLabel.replace(
                "{count}",
                String(data.totalReviewCount)
              )}
            </span>
          </div>

          {isExternal && (
            <ExternalLink
              className="ml-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]"
              aria-hidden="true"
            />
          )}
        </div>
      </a>
    </motion.div>
  );
}
