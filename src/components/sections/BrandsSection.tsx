"use client";

import { motion } from "framer-motion";
import { BUSINESS_CONFIG } from "@/config/business";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { useLanguage } from "@/providers/LanguageProvider";
import { SpotlightCard } from "@/components/ui/AnimatedCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BrandsSection() {
  const { t } = useLanguage();

  return (
    <section className="section-py-tight bg-[var(--bg-page)]">
      <Container>
        <SectionHeading
          eyebrow={t.home.brands.eyebrow}
          title={t.home.brands.title}
          subtitle={t.home.brands.subtitle}
          align="center"
        />

        <div className="mx-auto mt-10 max-w-5xl">
          <SpotlightCard
            radius="1.75rem"
            hoverLift={false}
            innerClassName="bg-[var(--bg-subtle)]/65"
          >
            <div className="grid grid-cols-2 divide-x divide-y divide-[var(--border-subtle)] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
              {BUSINESS_CONFIG.brandsServiced.map((brand, index) => (
                <motion.div
                  key={brand}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.025, 0.3),
                    ease: MOTION_EASE,
                  }}
                  className="flex min-h-[68px] items-center justify-center px-3 py-3 text-center text-sm font-extrabold tracking-tight text-[var(--text-secondary)] transition-colors duration-200 hover:bg-[var(--bg-card)] hover:text-[var(--brand-primary)]"
                >
                  {brand}
                </motion.div>
              ))}
            </div>
          </SpotlightCard>
        </div>

        <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-relaxed text-[var(--text-muted)]">
          {t.home.brands.disclaimer}
        </p>
      </Container>
    </section>
  );
}
