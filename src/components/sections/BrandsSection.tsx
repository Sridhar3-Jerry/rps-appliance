"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BUSINESS_CONFIG } from "@/config/business";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { useLanguage } from "@/providers/LanguageProvider";
import { SpotlightCard } from "@/components/ui/AnimatedCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const logos: Record<(typeof BUSINESS_CONFIG.brandsServiced)[number], string> = {
  LG: "lg.svg",
  Samsung: "samsung.svg",
  Voltas: "voltas.svg",
  Daikin: "daikin.svg",
  "Blue Star": "blue-star.svg",
  Hitachi: "hitachi.png",
  Carrier: "carrier.png",
  "O General": "o-general.png",
  Whirlpool: "whirlpool.svg",
  IFB: "ifb.svg",
  Bosch: "bosch.svg",
  Panasonic: "panasonic.svg",
  Godrej: "godrej.png",
  Haier: "haier.png",
};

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
            <div className="grid grid-cols-2 gap-px bg-slate-200 lg:grid-cols-7">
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
                  className="flex min-h-[72px] items-center justify-center bg-white px-4 py-3 transition-colors hover:bg-slate-50 sm:min-h-20"
                >
                  <Image
                    src={`/images/brands/${logos[brand]}`}
                    alt={brand}
                    width={112}
                    height={36}
                    unoptimized
                    className="h-9 w-full max-w-28 object-contain"
                  />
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
