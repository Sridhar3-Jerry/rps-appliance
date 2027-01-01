"use client";

import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Fan,
  MapPin,
  MessageSquareHeart,
  Pause,
  Play,
  Quote,
  ThermometerSnowflake,
  Waves,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  isReviewPreview,
  previewLabel,
  STATIC_TESTIMONIALS,
  getTestimonialsSummary,
} from "@/config/testimonials";
import { trackWhatsAppClick } from "@/lib/analytics";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import type { ApplianceKey, Testimonial } from "@/types";
import { AnimatedCard, SpotlightCard } from "@/components/ui/AnimatedCard";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const APPLIANCE_META: Record<
  ApplianceKey,
  {
    icon: typeof Fan;
    badgeClass: string;
  }
> = {
  ac: {
    icon: Fan,
    badgeClass: "bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]",
  },
  refrigerator: {
    icon: ThermometerSnowflake,
    badgeClass: "bg-[var(--brand-sky-soft)] text-[var(--brand-sky)]",
  },
  "washing-machine": {
    icon: Waves,
    badgeClass: "bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]",
  },
};

const AVATAR_TONES = [
  "bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]",
  "bg-[var(--brand-sky-soft)] text-[var(--brand-sky)]",
  "bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]",
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
}

/**
 * Static homepage customer testimonials section with a seamless continuous
 * auto-scrolling marquee (enabled by default on both mobile & desktop) that
 * also supports full manual scrolling: native touch swipe, trackpad scroll,
 * mouse click-and-drag, and Prev/Next step buttons.
 */
export function TestimonialsSection() {
  const { locale, t } = useLanguage();
  const copy = t.home.testimonials;
  const { averageRating, totalCount, displayCountLabel, breakdown } =
    getTestimonialsSummary(STATIC_TESTIMONIALS);

  const viewportRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  // Float accumulator prevents sub-pixel rounding stalls at 60/120Hz.
  const scrollPosRef = useRef(0);
  const isUserPausedRef = useRef(false);
  const isHoverPausedRef = useRef(false);
  const isTouchActiveRef = useRef(false);
  const isMouseDraggingRef = useRef(false);
  const isFocusPausedRef = useRef(false);
  const cooldownUntilRef = useRef(0);

  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);

  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const getMetrics = useCallback(() => {
    const firstSet = firstSetRef.current;
    if (!firstSet || totalCount === 0) {
      return { loopWidth: 0, cardStep: 0 };
    }
    const loopWidth = firstSet.offsetWidth;
    const cardStep = loopWidth / totalCount;
    return { loopWidth, cardStep };
  }, [totalCount]);

  const updateActiveIndex = useCallback(
    (scrollLeft: number) => {
      const { loopWidth, cardStep } = getMetrics();
      if (loopWidth <= 0 || cardStep <= 0) return;
      const normalized = ((scrollLeft % loopWidth) + loopWidth) % loopWidth;
      const next = Math.round(normalized / cardStep) % totalCount;
      setActiveIndex((prev) => (prev === next ? prev : next));
    },
    [getMetrics, totalCount]
  );

  // Keep user-pause ref in sync with state.
  useEffect(() => {
    isUserPausedRef.current = isUserPaused;
  }, [isUserPaused]);

  // Continuous seamless auto-scroll loop (ON by default on mobile & desktop).
  useEffect(() => {
    if (totalCount <= 1) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      const el = viewportRef.current;
      const { loopWidth } = getMetrics();

      const blocked =
        !el ||
        loopWidth <= 0 ||
        isUserPausedRef.current ||
        isHoverPausedRef.current ||
        isTouchActiveRef.current ||
        isMouseDraggingRef.current ||
        isFocusPausedRef.current ||
        now < cooldownUntilRef.current;

      if (!blocked && el) {
        // Gentle, readable glide speed on both mobile and desktop.
        const speedPxPerSec = window.innerWidth < 768 ? 36 : 44;
        let next = scrollPosRef.current + (speedPxPerSec * dt) / 1000;

        if (next >= loopWidth) {
          next -= loopWidth;
        } else if (next < 0) {
          next += loopWidth;
        }

        scrollPosRef.current = next;
        el.scrollLeft = next;
        updateActiveIndex(next);
      } else if (el && loopWidth > 0) {
        // Keep accumulator and counter synced with manual or button scroll position.
        scrollPosRef.current = el.scrollLeft;
        updateActiveIndex(el.scrollLeft);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [getMetrics, totalCount, updateActiveIndex]);

  // Handle manual scrolling (touch swipe, trackpad, wheel, arrow button smooth scroll).
  const handleScroll = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;

    const currentRaw = el.scrollLeft;
    // Ignore scroll events emitted by our own auto-scroll frame.
    if (Math.abs(currentRaw - scrollPosRef.current) < 2) {
      return;
    }

    const { loopWidth } = getMetrics();
    let current = currentRaw;

    // Seamless infinite wrap when user manually swipes past the end of copy 1.
    if (loopWidth > 0 && current >= loopWidth) {
      current -= loopWidth;
      scrollPosRef.current = current;
      el.scrollLeft = current;
    } else {
      scrollPosRef.current = current;
    }

    updateActiveIndex(current);

    // Pause auto-scroll briefly after user finishes a manual swipe/wheel gesture.
    if (!isUserPausedRef.current) {
      cooldownUntilRef.current = performance.now() + 1800;
    }
  }, [getMetrics, updateActiveIndex]);

  // Desktop mouse click-and-drag manual scrolling (leaves mobile touch 100% native).
  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      const el = viewportRef.current;
      if (!el) return;

      isMouseDraggingRef.current = true;
      setIsDragging(true);
      dragStartXRef.current = event.clientX;
      dragStartScrollLeftRef.current = el.scrollLeft;
      el.setPointerCapture(event.pointerId);
    },
    []
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!isMouseDraggingRef.current) return;
      const el = viewportRef.current;
      if (!el) return;

      const deltaX = event.clientX - dragStartXRef.current;
      const { loopWidth } = getMetrics();
      let next = dragStartScrollLeftRef.current - deltaX;

      if (loopWidth > 0) {
        if (next >= loopWidth) {
          next -= loopWidth;
          dragStartScrollLeftRef.current -= loopWidth;
        } else if (next < 0) {
          next += loopWidth;
          dragStartScrollLeftRef.current += loopWidth;
        }
      }

      scrollPosRef.current = next;
      el.scrollLeft = next;
      updateActiveIndex(next);
    },
    [getMetrics, updateActiveIndex]
  );

  const endMouseDrag = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!isMouseDraggingRef.current) return;
      isMouseDraggingRef.current = false;
      setIsDragging(false);
      cooldownUntilRef.current = performance.now() + 1800;
      const el = viewportRef.current;
      if (el && el.hasPointerCapture(event.pointerId)) {
        el.releasePointerCapture(event.pointerId);
      }
    },
    []
  );

  // Manual Prev / Next button stepping by one card width.
  const stepByCard = useCallback(
    (delta: -1 | 1) => {
      const el = viewportRef.current;
      const { loopWidth, cardStep } = getMetrics();
      if (!el || loopWidth <= 0 || cardStep <= 0) return;

      cooldownUntilRef.current = performance.now() + 2600;

      // Wrap seamlessly before stepping left when near the start.
      if (delta < 0 && el.scrollLeft < cardStep) {
        const wrapped = el.scrollLeft + loopWidth;
        scrollPosRef.current = wrapped;
        el.scrollLeft = wrapped;
      }

      el.scrollBy({
        left: delta * cardStep,
        behavior: "smooth",
      });
    },
    [getMetrics]
  );

  if (totalCount <= 0) {
    return null;
  }

  const progressPercent = Math.round(((activeIndex + 1) / totalCount) * 100);
  const visibleBreakdown = breakdown.filter((row) => row.stars >= 3);
  const whatsappFeedbackUrl = buildWhatsAppUrl(copy.whatsappFeedbackMessage);

  const renderCard = (
    item: Testimonial,
    index: number,
    isDuplicate: boolean
  ) => {
    const name = item.name[locale];
    const location = item.location?.[locale];
    const text = item.text[locale];
    const dateLabel = item.dateLabel[locale];
    const applianceMeta = APPLIANCE_META[item.appliance];
    const ApplianceIcon = applianceMeta.icon;
    const avatarTone = AVATAR_TONES[index % AVATAR_TONES.length];

    return (
      <article
        key={`${isDuplicate ? "dup" : "main"}-${item.id}`}
        aria-hidden={isDuplicate || undefined}
        className="w-[82vw] max-w-[330px] shrink-0 sm:w-[340px] sm:max-w-none lg:w-[376px]"
      >
        <SpotlightCard
          radius="1.5rem"
          hoverLift={false}
          className="h-full"
          innerClassName="flex h-full min-h-[248px] flex-col p-4 sm:min-h-[258px] sm:p-6"
        >
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold",
                  avatarTone
                )}
              >
                {getInitials(item.name.en)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                  {name}
                </p>
                {location && (
                  <p className="flex items-center gap-1 truncate text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{location}</span>
                  </p>
                )}
              </div>
            </div>

            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[0.66rem] font-semibold sm:px-2.5 sm:text-[0.68rem]",
                applianceMeta.badgeClass
              )}
            >
              <ApplianceIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">
                {t.appliancesShort[item.appliance]}
              </span>
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <StarRating rating={item.rating} size="sm" />
              <span className="text-xs font-bold text-[var(--text-primary)]">
                {item.rating.toFixed(1)}
              </span>
            </div>
            <span className="shrink-0 text-[0.72rem] text-[var(--text-muted)]">
              {dateLabel}
            </span>
          </div>

          <blockquote className="mt-3.5 flex flex-1 flex-col justify-between gap-4">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              “{text}”
            </p>
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[0.7rem] font-semibold text-[var(--text-muted)]">
                #{index + 1} / {totalCount}
              </span>
              <AnimatedIcon
                variant="quote"
                className="text-[var(--brand-primary)]/25"
              >
                <Quote className="h-4 w-4" aria-hidden="true" />
              </AnimatedIcon>
            </div>
          </blockquote>
        </SpotlightCard>
      </article>
    );
  };

  return (
    <section
      id="testimonials"
      className="section-py relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 scroll-mt-24"
      aria-label={copy.title}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[var(--brand-primary-soft)] blur-3xl opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-[var(--brand-sky-soft)] blur-3xl opacity-55"
      />

      <Container className="relative">
        {/* Heading & Overall Rating Summary */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-10">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow={isReviewPreview ? previewLabel[locale] : copy.eyebrow}
              title={copy.title}
              subtitle={copy.subtitle}
            />
          </div>

          <AnimatedCard
            radius="1.5rem"
            hoverLift={false}
            active
            className="w-full lg:w-auto lg:min-w-[380px]"
            innerClassName="p-4 sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex shrink-0 flex-col items-start sm:items-center sm:text-center">
                <span className="text-[0.7rem] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {copy.averageLabel}
                </span>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {averageRating.toFixed(1)}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    / 5
                  </span>
                </div>
                <StarRating
                  rating={averageRating}
                  size="sm"
                  shine
                  stagger
                  className="mt-1.5"
                />
                <p className="mt-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                  {copy.reviewsCountLabel.replace("{count}", displayCountLabel)}
                </p>
                <span className="mt-2 inline-flex items-center rounded-full border border-[var(--brand-primary)]/15 bg-[var(--brand-primary-soft)] px-2.5 py-0.5 text-[0.68rem] font-semibold text-[var(--brand-primary)]">
                  {copy.showingStoriesLabel.replace(
                    "{total}",
                    String(totalCount)
                  )}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="hidden h-24 w-px bg-[var(--border-subtle)] sm:block"
              />

              <div className="flex flex-1 flex-col gap-2">
                {visibleBreakdown.map((row) => (
                  <div
                    key={row.stars}
                    aria-label={copy.starRowAria
                      .replace("{stars}", String(row.stars))
                      .replace("{percentage}", String(row.percentage))}
                    className="flex items-center gap-2 text-xs"
                  >
                    <span className="w-6 shrink-0 font-semibold text-[var(--text-secondary)]">
                      {row.stars}★
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--border-subtle)]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.percentage}%` }}
                        viewport={MOTION_VIEWPORT}
                        transition={{ duration: 0.65, ease: MOTION_EASE }}
                        className="h-full rounded-full bg-[#FBBC05]"
                      />
                    </div>
                    <span className="w-8 shrink-0 text-right font-semibold text-[var(--text-muted)]">
                      {row.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedCard>
        </div>

        {/* Continuous Auto-Scroll + Manual-Scroll Track */}
        <div
          className="relative mt-9 sm:mt-10"
          role="region"
          aria-roledescription="carousel"
          aria-label={copy.title}
        >
          <div
            ref={viewportRef}
            onScroll={handleScroll}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                isHoverPausedRef.current = true;
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") {
                isHoverPausedRef.current = false;
              }
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endMouseDrag}
            onPointerCancel={endMouseDrag}
            onTouchStart={() => {
              isTouchActiveRef.current = true;
            }}
            onTouchEnd={() => {
              isTouchActiveRef.current = false;
              if (!isUserPausedRef.current) {
                cooldownUntilRef.current = performance.now() + 1800;
              }
            }}
            onTouchCancel={() => {
              isTouchActiveRef.current = false;
              if (!isUserPausedRef.current) {
                cooldownUntilRef.current = performance.now() + 1800;
              }
            }}
            onFocusCapture={() => {
              isFocusPausedRef.current = true;
            }}
            onBlurCapture={() => {
              isFocusPausedRef.current = false;
            }}
            className={cn(
              "no-scrollbar scroll-auto overflow-x-auto py-2 touch-pan-x select-none md:[mask-image:linear-gradient(to_right,transparent,black_2.5%,black_97.5%,transparent)]",
              isDragging ? "cursor-grabbing" : "cursor-grab"
            )}
          >
            <div className="flex w-max items-stretch">
              <div
                ref={firstSetRef}
                className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-6 sm:pr-6"
              >
                {STATIC_TESTIMONIALS.map((item, idx) =>
                  renderCard(item, idx, false)
                )}
              </div>
              <div
                aria-hidden="true"
                className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-6 sm:pr-6"
              >
                {STATIC_TESTIMONIALS.map((item, idx) =>
                  renderCard(item, idx, true)
                )}
              </div>
            </div>
          </div>

          {/* Unified Responsive Controls: Status + Live Counter + Progress + Arrows */}
          <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-bold tabular-nums text-[var(--text-primary)]">
                {activeIndex + 1} / {totalCount}
              </span>

              <div className="h-1.5 min-w-[72px] flex-1 overflow-hidden rounded-full bg-[var(--border-subtle)] sm:max-w-[220px]">
                <div
                  className="h-full rounded-full bg-[var(--brand-primary)] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <span className="hidden items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[var(--text-secondary)] sm:inline-flex">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2 rounded-full",
                    isUserPaused
                      ? "bg-[var(--text-muted)]"
                      : "animate-pulse bg-[var(--brand-accent)]"
                  )}
                />
                {isUserPaused ? copy.pausedLabel : copy.autoScrollLabel}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 sm:justify-end">
              <span className="flex items-center gap-1.5 text-[0.72rem] font-medium text-[var(--text-muted)] sm:hidden">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    isUserPaused
                      ? "bg-[var(--text-muted)]"
                      : "animate-pulse bg-[var(--brand-accent)]"
                  )}
                />
                <span className="truncate">
                  {isUserPaused ? copy.pausedLabel : copy.swipeHint}
                </span>
              </span>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsUserPaused((prev) => !prev)}
                  aria-label={isUserPaused ? copy.playAria : copy.pauseAria}
                  aria-pressed={isUserPaused}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] shadow-xs transition-all hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] active:scale-95"
                >
                  {isUserPaused ? (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => stepByCard(-1)}
                  aria-label={copy.prevAria}
                  className="group inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs transition-all hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] active:scale-95"
                >
                  <ChevronLeft
                    className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => stepByCard(1)}
                  aria-label={copy.nextAria}
                  className="group inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs transition-all hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] active:scale-95"
                >
                  <ChevronRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom feedback prompt */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 px-4 py-4 text-center shadow-xs sm:mt-9 sm:flex-row sm:gap-5 sm:px-5 sm:text-left">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--text-secondary)]">
            <MessageSquareHeart
              className="h-4 w-4 shrink-0 text-[var(--brand-primary)]"
              aria-hidden="true"
            />
            <span>{copy.feedbackPrompt}</span>
          </div>
          <ShineButtonLink
            href={whatsappFeedbackUrl}
            external
            variant="whatsapp"
            size="sm"
            onClick={() => trackWhatsAppClick("testimonials_feedback")}
            className="w-full sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{copy.feedbackCta}</span>
          </ShineButtonLink>
        </div>
      </Container>
    </section>
  );
}
