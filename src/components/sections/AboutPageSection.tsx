"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
} from "lucide-react";
import Image from "next/image";
import { BUSINESS_CONFIG } from "@/config/business";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { toTelHref } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import { AnimatedCard, SpotlightCard } from "@/components/ui/AnimatedCard";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { ButtonLink, ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { PageHero } from "./PageHero";

export function AboutPageSection() {
  const { locale, t } = useLanguage();
  const serviceAreas = BUSINESS_CONFIG.serviceAreas[locale];
  const telHref = toTelHref(BUSINESS_CONFIG.contact.phoneHref);
  const whatsappUrl = buildWhatsAppUrl(t.floating.whatsappDefaultMessage);

  return (
    <>
      <PageHero
        eyebrow={t.aboutPage.hero.eyebrow}
        title={t.aboutPage.hero.title}
        subtitle={t.aboutPage.hero.subtitle}
        imageSrc="/images/about-team.jpg"
        imageAlt={t.aboutPage.hero.imageAlt}
        imagePosition="top"
        badgeIcon={
          <AnimatedIcon variant="shield" glow>
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </AnimatedIcon>
        }
        badgeTitle={t.aboutPage.hero.badgeTitle}
        badgeSubtitle={t.aboutPage.hero.badgeSubtitle}
        actions={
          <>
            <ShineButtonLink
              href="/contact"
              variant="primary"
              size="lg"
            >
              <span>{t.common.bookService}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </ShineButtonLink>
            <ButtonLink
              href={whatsappUrl}
              external
              variant="whatsapp"
              size="lg"
              onClick={() => trackWhatsAppClick("about_hero")}
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{t.common.chatOnWhatsapp}</span>
            </ButtonLink>
            <ButtonLink
              href={telHref}
              variant="outline"
              size="lg"
              onClick={() => trackPhoneClick("about_hero")}
              className="bg-[var(--bg-card)]/80"
            >
              <AnimatedIcon variant="ring">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </AnimatedIcon>
              <span>{t.common.callNow}</span>
            </ButtonLink>
          </>
        }
      />

      <section className="section-py bg-[var(--bg-page)]">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: 0.5, ease: MOTION_EASE }}
              className="lg:col-span-7"
            >
              <SectionHeading
                eyebrow={t.aboutPage.intro.eyebrow}
                title={t.aboutPage.intro.title}
              />
              <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {t.aboutPage.intro.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <SpotlightCard
                radius="1.5rem"
                hoverLift={false}
                innerClassName="p-6"
              >
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {t.aboutPage.intro.focusTitle}
                </h3>
                <ul className="mt-4 flex flex-col gap-3 text-sm text-[var(--text-secondary)]">
                  {t.aboutPage.intro.focusItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <AnimatedIcon
                        variant="check"
                        className="mt-0.5 text-[var(--brand-primary)]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </AnimatedIcon>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>

              <SpotlightCard radius="1.5rem">
                <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <Image
                    src="/images/ac-installation.jpg"
                    alt={t.aboutPage.commitment.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              </SpotlightCard>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-py border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <Container>
          <SectionHeading
            eyebrow={t.aboutPage.missionVision.eyebrow}
            title={t.aboutPage.missionVision.title}
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <AnimatedCard radius="1.75rem" innerClassName="p-5 sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                <AnimatedIcon variant="star" glow>
                  <Target className="h-6 w-6" aria-hidden="true" />
                </AnimatedIcon>
              </span>
              <h3 className="fluid-h3 mt-5 font-extrabold text-[var(--text-primary)]">
                {t.aboutPage.missionVision.missionTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {t.aboutPage.missionVision.missionText}
              </p>
            </AnimatedCard>

            <AnimatedCard
              darkSurface
              active
              delay={0.08}
              radius="1.75rem"
              innerClassName="p-5 text-white sm:p-9"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-sky-200">
                <AnimatedIcon variant="shield" glow>
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </AnimatedIcon>
              </span>
              <h3 className="fluid-h3 mt-5 font-extrabold text-white">
                {t.aboutPage.missionVision.visionTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-blue-100/90 sm:text-base">
                {t.aboutPage.missionVision.visionText}
              </p>
            </AnimatedCard>
          </div>
        </Container>
      </section>

      <section className="section-py bg-[var(--bg-page)]">
        <Container>
          <SectionHeading
            eyebrow={t.aboutPage.commitment.eyebrow}
            title={t.aboutPage.commitment.title}
            subtitle={t.aboutPage.commitment.subtitle}
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.aboutPage.commitment.pillars.map((pillar, idx) => (
              <AnimatedCard
                key={pillar.title}
                delay={idx * 0.06}
                radius="1.5rem"
                innerClassName="flex h-full flex-col p-5 sm:p-6"
              >
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-primary-soft)] text-xs font-extrabold text-[var(--brand-primary)]">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pillar.description}
                </p>
              </AnimatedCard>
            ))}
          </div>

          <AnimatedCard
            radius="1.75rem"
            hoverLift={false}
            className="mt-10"
            innerClassName="flex flex-col gap-5 bg-[var(--bg-subtle)] p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                <AnimatedIcon variant="pin">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </AnimatedIcon>
              </span>
              <div>
                <p className="text-xs font-bold tracking-wide text-[var(--brand-primary)] uppercase">
                  {t.aboutPage.coverage.eyebrow}
                </p>
                <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
                  {t.aboutPage.coverage.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {t.aboutPage.coverage.subtitle}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] shadow-xs"
                >
                  {area}
                </span>
              ))}
            </div>
          </AnimatedCard>
        </Container>
      </section>
    </>
  );
}
