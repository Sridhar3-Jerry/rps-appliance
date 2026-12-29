"use client";

import { motion } from "framer-motion";
import { CalendarCheck, MessageSquareText, PhoneCall, Wrench } from "lucide-react";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { useLanguage } from "@/providers/LanguageProvider";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import {
  AnimatedIcon,
  type AnimatedIconVariant,
} from "@/components/ui/AnimatedIcon";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEP_META: Array<{ icon: typeof Wrench; anim: AnimatedIconVariant }> = [
  { icon: PhoneCall, anim: "ring" },
  { icon: MessageSquareText, anim: "envelope" },
  { icon: CalendarCheck, anim: "calendar" },
  { icon: Wrench, anim: "wrench" },
];

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section className="section-py relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
      <Container>
        <SectionHeading
          eyebrow={t.home.process.eyebrow}
          title={t.home.process.title}
          subtitle={t.home.process.subtitle}
          align="center"
        />

        <div className="relative mt-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:mt-12 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-16 left-16 hidden h-[2px] overflow-hidden rounded-full bg-[var(--border-subtle)] lg:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: 0.9, delay: 0.15, ease: MOTION_EASE }}
              style={{ transformOrigin: "0% 50%" }}
              className="h-full w-full bg-gradient-to-r from-[#0d52c7] via-[#0284c7] to-[#0f766e]"
            />
          </div>

          {t.home.process.steps.map((step, index) => {
            const { icon: Icon, anim } = STEP_META[index] ?? STEP_META[3];
            return (
              <AnimatedCard
                key={step.step}
                delay={index * 0.08}
                radius="1.5rem"
                innerClassName="group flex h-full flex-col items-start p-5 sm:p-6"
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-primary)] text-white shadow-[0_8px_18px_-8px_rgba(13,82,199,0.55)]">
                    <AnimatedIcon variant={anim} glow>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </AnimatedIcon>
                  </span>
                  <span className="text-2xl font-extrabold tracking-tight text-[var(--border-strong)] transition-colors group-hover:text-[var(--brand-primary)]/45">
                    {step.step}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-extrabold text-[var(--text-primary)] sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </AnimatedCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
