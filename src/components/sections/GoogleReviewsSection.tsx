"use client";

import { ExternalLink, PenSquare } from "lucide-react";
import { trackGoogleReviewClick } from "@/lib/analytics";
import { useLanguage } from "@/providers/LanguageProvider";
import type { GoogleReviewsData } from "@/types";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { ButtonLink, ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoogleGIcon } from "@/components/ui/GoogleBrandMark";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { GoogleReviewCarousel } from "./GoogleReviewCarousel";

interface GoogleReviewsSectionProps {
  data: GoogleReviewsData | null;
}

/**
 * Dedicated homepage Google Customer Reviews section.
 * Automatically stays hidden when genuine Google Places credentials are not configured.
 */
export function GoogleReviewsSection({ data }: GoogleReviewsSectionProps) {
  const { t } = useLanguage();

  if (!data || data.totalReviewCount <= 0) {
    return null;
  }

  const r = t.home.reviews;

  return (
    <section
      id="google-reviews"
      className="section-py relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-page)] scroll-mt-20"
      aria-labelledby="google-reviews-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-[var(--brand-primary-soft)] blur-3xl opacity-60"
      />

      <Container className="relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={r.eyebrow}
            title={r.title}
            subtitle={r.subtitle}
          />

          <AnimatedCard
            radius="1.25rem"
            hoverLift={false}
            active
            className="w-full lg:w-auto lg:min-w-[340px]"
            innerClassName="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <GoogleGIcon className="h-7 w-7" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {data.rating.toFixed(1)}
                  </span>
                  <StarRating rating={data.rating} size="sm" shine stagger />
                </div>
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  {r.reviewsCountLabel.replace(
                    "{count}",
                    String(data.totalReviewCount)
                  )}
                </p>
              </div>
            </div>
          </AnimatedCard>
        </div>

        {data.reviews.length > 0 && (
          <ScrollReveal delay={0.08} className="mt-10">
            <GoogleReviewCarousel reviews={data.reviews} />
          </ScrollReveal>
        )}

        {(data.googleMapsUrl || data.writeReviewUrl) && (
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            {data.googleMapsUrl && (
              <ButtonLink
                href={data.googleMapsUrl}
                external
                variant="outline"
                size="md"
                onClick={() => trackGoogleReviewClick("view")}
                className="bg-[var(--bg-card)]"
              >
                <GoogleGIcon className="h-4 w-4" />
                <span>{r.viewAllCta}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            )}
            {data.writeReviewUrl && (
              <ShineButtonLink
                href={data.writeReviewUrl}
                external
                variant="primary"
                size="md"
                onClick={() => trackGoogleReviewClick("leave")}
              >
                <PenSquare className="h-4 w-4" aria-hidden="true" />
                <span>{r.leaveReviewCta}</span>
              </ShineButtonLink>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
