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
  Fan,
  Phone,
  ShieldCheck,
  ThermometerSnowflake,
  Waves,
} from "lucide-react";
import Image from "next/image";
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
import {
  AirflowBackground,
  FloatingBadge,
} from "@/components/ui/MotionPrimitives";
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

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReduced ? 0 : 42]
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReduced ? 1 : 1.05]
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

      <Container className="relative py-8 sm:py-14 lg:py-18 xl:py-20">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Content column */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.055 } },
            }}
            className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-6"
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

            {/* Prominent Google Rating badge inside initial viewport (hidden if unconfigured) */}
            <GoogleRatingBadge data={googleReviews} />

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

          {/* Visual column with animated lighting border & parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.08, ease: MOTION_EASE }}
            className="relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full rounded-[2rem] border border-[var(--brand-primary)]/18 bg-[var(--brand-primary-soft)]/50 sm:block"
            />

            <div className="glow-border-shell glow-border-shell-active [--card-radius:1.75rem]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(1.75rem-1px)] bg-[var(--bg-subtle)] shadow-[var(--shadow-elevated)]">
                <motion.div
                  style={{ y: imageY, scale: imageScale }}
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src="/images/hero-technician.jpg"
                    alt={t.home.hero.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07101f]/36 via-transparent to-transparent"
                />
              </div>
            </div>

            <FloatingBadge
              offsetY={5}
              duration={6}
              className="mt-3 sm:absolute sm:bottom-5 sm:left-5 sm:mt-0 sm:max-w-[270px]"
            >
              <div className="glass-surface glow-border-shell flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[var(--shadow-elevated)] [--card-radius:1rem]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary)] text-white shadow-sm">
                  <AnimatedIcon variant="shield" glow>
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </AnimatedIcon>
                </span>
                <div className="min-w-0 leading-snug">
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {t.home.hero.badgeTitle}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {t.home.hero.badgeSubtitle}
                  </p>
                </div>
              </div>
            </FloatingBadge>

            <FloatingBadge
              offsetY={6}
              duration={5.2}
              delay={0.6}
              className="hidden xl:block xl:absolute xl:top-5 xl:-right-4"
            >
              <div className="glass-surface glow-border-shell flex flex-col gap-2 rounded-2xl p-3 shadow-[var(--shadow-elevated)] [--card-radius:1rem]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                    <AnimatedIcon variant="fan" continuous duration={7}>
                      <Fan className="h-3.5 w-3.5" aria-hidden="true" />
                    </AnimatedIcon>
                  </span>
                  <span>{t.home.hero.floatingChips.ac}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--brand-sky-soft)] text-[var(--brand-sky)]">
                    <AnimatedIcon variant="snowflake" continuous duration={16}>
                      <ThermometerSnowflake
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </AnimatedIcon>
                  </span>
                  <span>{t.home.hero.floatingChips.fridge}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                    <AnimatedIcon variant="cooling" continuous duration={3.6}>
                      <Waves className="h-3.5 w-3.5" aria-hidden="true" />
                    </AnimatedIcon>
                  </span>
                  <span>{t.home.hero.floatingChips.washer}</span>
                </div>
              </div>
            </FloatingBadge>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
