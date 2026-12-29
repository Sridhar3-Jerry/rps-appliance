"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeIndianRupee,
  CheckCircle2,
  Clock,
  Headphones,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { useLanguage } from "@/providers/LanguageProvider";
import type { FeatureItem } from "@/types";
import { AnimatedCard, SpotlightCard } from "@/components/ui/AnimatedCard";
import {
  AnimatedIcon,
  type AnimatedIconVariant,
} from "@/components/ui/AnimatedIcon";
import { ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICON_MAP: Record<
  FeatureItem["icon"],
  { icon: typeof Wrench; anim: AnimatedIconVariant }
> = {
  wrench: { icon: Wrench, anim: "wrench" },
  badgeDollar: { icon: BadgeIndianRupee, anim: "check" },
  clock: { icon: Clock, anim: "calendar" },
  shield: { icon: ShieldCheck, anim: "shield" },
  users: { icon: Headphones, anim: "headset" },
  checkCircle: { icon: CheckCircle2, anim: "check" },
};

export function WhyChooseSection() {
  const { locale, t } = useLanguage();
  const [leadItem, ...otherItems] = t.home.whyChoose.items;
  const leadMeta = leadItem ? ICON_MAP[leadItem.icon] : ICON_MAP.wrench;
  const LeadIcon = leadMeta.icon;
  const serviceAreas = BUSINESS_CONFIG.serviceAreas[locale];

  return (
    <section className="section-py bg-[var(--bg-page)]">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SectionHeading
              eyebrow={t.home.whyChoose.eyebrow}
              title={t.home.whyChoose.title}
              subtitle={t.home.whyChoose.subtitle}
            />

            {leadItem && (
              <AnimatedCard
                darkSurface
                active
                radius="1.75rem"
                innerClassName="relative p-5 text-white sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-sky-400/20 blur-2xl"
                />
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[0.7rem] font-semibold text-blue-100">
                  {t.home.whyChoose.featuredLabel}
                </span>
                <span className="mt-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-sky-200">
                  <AnimatedIcon variant={leadMeta.anim} glow>
                    <LeadIcon className="h-6 w-6" aria-hidden="true" />
                  </AnimatedIcon>
                </span>
                <h3 className="fluid-h3 mt-4 font-bold text-white">
                  {leadItem.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-blue-100/90">
                  {leadItem.description}
                </p>
                <div className="mt-6">
                  <ShineButtonLink href="/contact" variant="white" size="sm">
                    <span>{t.common.bookService}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </ShineButtonLink>
                </div>
              </AnimatedCard>
            )}
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <SpotlightCard
              radius="1.75rem"
              hoverLift={false}
              innerClassName="divide-y divide-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 px-4 sm:px-8"
            >
              {otherItems.map((item, index) => {
                const { icon: Icon, anim } = ICON_MAP[item.icon];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={MOTION_VIEWPORT}
                    transition={{
                      duration: 0.44,
                      delay: index * 0.06,
                      ease: MOTION_EASE,
                    }}
                    className="group flex items-start gap-3.5 py-4 sm:gap-5 sm:py-6"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--brand-primary)] shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--brand-primary)]/40 group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                      <AnimatedIcon variant={anim}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </AnimatedIcon>
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-[1.06rem]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </SpotlightCard>

            <AnimatedCard
              radius="1.25rem"
              hoverLift={false}
              innerClassName="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                  <AnimatedIcon variant="pin">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </AnimatedIcon>
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    {t.home.whyChoose.coverageTitle}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {t.home.whyChoose.coverageSubtitle}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:max-w-[360px] sm:justify-end">
                {serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </AnimatedCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
