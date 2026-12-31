"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Fan,
  Phone,
  ShieldCheck,
  ThermometerSnowflake,
  Waves,
} from "lucide-react";
import { useRef } from "react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  trackEvent,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/analytics";
import { MOTION_EASE, heroTextItem } from "@/lib/motion";
import { toTelHref } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import type { GoogleReviewsData } from "@/types";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { ButtonLink, ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoogleRatingBadge } from "@/components/ui/GoogleRatingBadge";
import { HeroFilm } from "@/components/ui/HeroFilm";
import { TestimonialsRatingBadge } from "@/components/ui/TestimonialsRatingBadge";
import { AirflowBackground } from "@/components/ui/MotionPrimitives";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface HeroSectionProps {
  googleReviews?: GoogleReviewsData | null;
}

export function HeroSection({ googleReviews = null }: HeroSectionProps) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const reelY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReduced ? 0 : 24]
  );

  const whatsappUrl = buildWhatsAppUrl(t.floating.whatsappDefaultMessage);
  const telHref = toTelHref(BUSINESS_CONFIG.contact.phoneHref);

  return (
    <section
      ref={sectionRef}
      className="bg-cooling-grid relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-page)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_78%_30%,var(--brand-primary-soft),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[var(--brand-sky-soft)] blur-3xl opacity-70"
      />
      <AirflowBackground />

      <Container className="relative py-8 lg:py-[clamp(1rem,4svh,3.5rem)]">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Content column */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.055 } },
            }}
            className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-6 lg:gap-[clamp(0.75rem,2svh,1.25rem)]"
          >
            <motion.span
              variants={heroTextItem}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--brand-primary)]/20 bg-[var(--brand-primary-soft)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--brand-primary)]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]"
              />
              {t.home.hero.eyebrow}
            </motion.span>

            <motion.h1
              variants={heroTextItem}
              className="fluid-hero font-extrabold text-[var(--text-primary)] text-balance"
            >
              {t.home.hero.title}{" "}
              <span className="bg-gradient-to-r from-[#0d52c7] via-[#0284c7] to-[#0d52c7] bg-clip-text text-transparent dark:from-[#6aa2ff] dark:via-[#38bdf8] dark:to-[#6aa2ff]">
                {t.home.hero.titleHighlight}
              </span>
            </motion.h1>

            <motion.p
              variants={heroTextItem}
              className="fluid-lead max-w-xl text-[var(--text-secondary)] text-pretty"
            >
              {t.home.hero.subtitle}
            </motion.p>

            {/* Primary conversion CTAs with animated shine & glow */}
            <motion.div
              variants={heroTextItem}
              className="grid grid-cols-1 gap-2.5 pt-1 min-[390px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            >
              <ShineButtonLink
                href={telHref}
                variant="primary"
                size="lg"
                onClick={() => trackPhoneClick("hero")}
                className="w-full sm:w-auto"
              >
                <AnimatedIcon variant="ring">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                </AnimatedIcon>
                <span>{t.home.hero.primaryCta}</span>
              </ShineButtonLink>

              <ShineButtonLink
                href={whatsappUrl}
                external
                variant="whatsapp"
                size="lg"
                onClick={() => trackWhatsAppClick("hero")}
                className="w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:scale-110" />
                <span>{t.home.hero.whatsappCta}</span>
              </ShineButtonLink>

              <ButtonLink
                href="/contact"
                variant="outline"
                size="lg"
                onClick={() =>
                  trackEvent("cta_click", { location: "hero_book" })
                }
                className="col-span-full w-full bg-[var(--bg-card)]/80 sm:col-auto sm:w-auto"
              >
                <span>{t.home.hero.secondaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>
            </motion.div>

            <motion.p
              variants={heroTextItem}
              className="inline-flex max-w-full items-center gap-2 rounded-2xl bg-[var(--bg-subtle)] px-3 py-2 text-sm font-semibold text-[var(--brand-primary)]"
            >
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.common.salemVisit}
            </motion.p>

            {/* Overall rating badge inside initial viewport (prefers live Google reviews when configured) */}
            {googleReviews && googleReviews.totalReviewCount > 0 ? (
              <GoogleRatingBadge data={googleReviews} />
            ) : (
              <TestimonialsRatingBadge />
            )}

            <motion.p
              variants={heroTextItem}
              className="text-xs font-medium text-[var(--text-muted)]"
            >
              {t.home.hero.microcopy}
            </motion.p>

            {/* Verified highlights */}
            <motion.ul
              variants={heroTextItem}
              className="mt-1 grid grid-cols-1 gap-2.5 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-secondary)]"
            >
              {t.home.hero.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <AnimatedIcon
                    variant="check"
                    className="mt-0.5 text-[var(--brand-accent)]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </AnimatedIcon>
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Service film and trust strip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.08, ease: MOTION_EASE }}
            style={{ y: reelY }}
            className="relative mx-auto w-full min-w-0 max-w-[38rem] will-change-transform lg:col-span-6 lg:self-start"
          >
            <div className="relative mx-auto w-full max-w-[max(10rem,calc(100svh-10rem))] scroll-mt-20 lg:max-w-[max(10rem,calc(100svh-14rem))]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full rounded-[2rem] border border-[var(--brand-primary)]/18 bg-[var(--brand-primary-soft)]/50 sm:block"
              />
              <HeroFilm />
            </div>

            {/* Clean trust badge & appliance chips neatly below the player (zero overlay clutter) */}
            <div className="relative mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <div className="glass-surface flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xs">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary)] text-white shadow-xs">
                  <AnimatedIcon variant="shield" glow>
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </AnimatedIcon>
                </span>
                <div className="min-w-0 leading-snug">
                  <p className="text-xs font-bold text-[var(--text-primary)]">
                    {t.home.hero.badgeTitle}
                  </p>
                  <p className="text-[0.7rem] text-[var(--text-secondary)]">
                    {t.home.hero.badgeSubtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[0.7rem] font-semibold text-[var(--text-primary)] shadow-xs">
                  <Fan
                    className="h-3.5 w-3.5 text-[var(--brand-primary)]"
                    aria-hidden="true"
                  />
                  <span>{t.appliancesShort.ac}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[0.7rem] font-semibold text-[var(--text-primary)] shadow-xs">
                  <ThermometerSnowflake
                    className="h-3.5 w-3.5 text-[var(--brand-sky)]"
                    aria-hidden="true"
                  />
                  <span>{t.appliancesShort.refrigerator}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[0.7rem] font-semibold text-[var(--text-primary)] shadow-xs">
                  <Waves
                    className="h-3.5 w-3.5 text-[var(--brand-accent)]"
                    aria-hidden="true"
                  />
                  <span>{t.appliancesShort["washing-machine"]}</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
