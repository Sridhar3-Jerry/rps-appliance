"use client";

import { Quote } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/LanguageProvider";
import type { GoogleReview } from "@/types";
import { SpotlightCard } from "@/components/ui/AnimatedCard";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { GoogleGIcon } from "@/components/ui/GoogleBrandMark";
import { StarRating } from "@/components/ui/StarRating";

interface GoogleReviewCardProps {
  review: GoogleReview;
  className?: string;
}

const COLLAPSE_LENGTH = 175;

/**
 * Individual verified Google customer review card with animated lighting border,
 * desktop spotlight, Google logo, fractional star display, and accessible Read More/Less.
 */
export function GoogleReviewCard({ review, className }: GoogleReviewCardProps) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const hasLongText = review.text.length > COLLAPSE_LENGTH;
  const displayText =
    hasLongText && !expanded
      ? `${review.text.slice(0, COLLAPSE_LENGTH).trimEnd()}…`
      : review.text;

  return (
    <SpotlightCard
      radius="1.5rem"
      className={cn("h-full", className)}
      innerClassName="flex h-full flex-col p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {review.authorPhotoUrl ? (
            // External Google avatar URL — standard img avoids remote domain config lock-in
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={review.authorPhotoUrl}
              alt=""
              width={40}
              height={40}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-10 w-10 shrink-0 rounded-full border border-[var(--border-subtle)] object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-primary-soft)] text-sm font-extrabold text-[var(--brand-primary)]"
            >
              {review.authorName.charAt(0).toUpperCase()}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[var(--text-primary)]">
              {review.authorName}
            </p>
            {review.relativeTime && (
              <p className="text-xs text-[var(--text-muted)]">
                {review.relativeTime}
              </p>
            )}
          </div>
        </div>
        <GoogleGIcon className="mt-0.5 h-5 w-5 shrink-0" />
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <StarRating rating={review.rating} size="sm" />
        <AnimatedIcon
          variant="quote"
          className="text-[var(--brand-primary)]/30"
        >
          <Quote className="h-4 w-4" aria-hidden="true" />
        </AnimatedIcon>
      </div>

      {review.text && (
        <div className="mt-3 flex-1">
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {displayText}
          </p>
          {hasLongText && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="mt-2 cursor-pointer text-xs font-bold text-[var(--brand-primary)] underline-offset-4 transition-colors hover:underline"
            >
              {expanded ? t.home.reviews.readLess : t.home.reviews.readMore}
            </button>
          )}
        </div>
      )}
    </SpotlightCard>
  );
}
