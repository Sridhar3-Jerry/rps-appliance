"use client";

import { servicePaths } from "@/config/service-paths";
import { ServiceAreas } from "@/components/ui/ServiceAreas";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Fan,
  Phone,
  ThermometerSnowflake,
  Waves,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  trackEvent,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/analytics";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";
import { toTelHref } from "@/lib/utils";
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import type { ApplianceKey } from "@/types";
import { AnimatedCard, SpotlightCard } from "@/components/ui/AnimatedCard";
import {
  AnimatedIcon,
  type AnimatedIconVariant,
} from "@/components/ui/AnimatedIcon";
import { ButtonLink, ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ApplianceVideoStrip } from "./ApplianceVideoStrip";
import { PageHero } from "./PageHero";

const APPLIANCE_META: Record<
  ApplianceKey,
  { icon: typeof Fan; anim: AnimatedIconVariant }
> = {
  ac: { icon: Fan, anim: "fan" },
  refrigerator: { icon: ThermometerSnowflake, anim: "snowflake" },
  "washing-machine": { icon: Waves, anim: "cooling" },
};

export function ServicesDetailSection({
  appliance,
}: {
  appliance?: ApplianceKey;
}) {
  const { locale, t } = useLanguage();
  const telHref = toTelHref(BUSINESS_CONFIG.contact.phoneHref);
  const defaultWaUrl = buildWhatsAppUrl(t.floating.whatsappDefaultMessage);

  return (
    <>
      {!appliance && (
        <>
          <PageHero
            eyebrow={t.servicesPage.hero.eyebrow}
            title={t.servicesPage.hero.title}
            subtitle={t.servicesPage.hero.subtitle}
            imageSrc="/images/hero-services.jpg"
            imageAlt={t.servicesPage.hero.imageAlt}
            imagePosition="top"
            badgeIcon={
              <AnimatedIcon variant="wrench" glow>
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </AnimatedIcon>
            }
            badgeTitle={t.servicesPage.hero.badgeTitle}
            badgeSubtitle={t.servicesPage.hero.badgeSubtitle}
            actions={
              <>
                <ShineButtonLink
                  href="/contact"
                  variant="primary"
                  size="lg"
                  onClick={() =>
                    trackEvent("cta_click", { location: "services_hero_book" })
                  }
                >
                  <span>{t.servicesPage.hero.primaryCta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </ShineButtonLink>
                <ShineButtonLink
                  href={defaultWaUrl}
                  external
                  variant="whatsapp"
                  size="lg"
                  onClick={() => trackWhatsAppClick("services_hero")}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.servicesPage.hero.whatsappCta}</span>
                </ShineButtonLink>
                <ButtonLink
                  href={telHref}
                  variant="outline"
                  size="lg"
                  onClick={() => trackPhoneClick("services_hero")}
                  className="bg-[var(--bg-card)]/80"
                >
                  <AnimatedIcon variant="ring">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </AnimatedIcon>
                  <span>{t.servicesPage.hero.secondaryCta}</span>
                </ButtonLink>
              </>
            }
            bottomSlot={
              <nav
                aria-label={t.servicesPage.quickNavLabel}
                className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pt-2 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 sm:gap-2.5"
              >
                {t.servicesPage.sections.map((section) => {
                  const { icon: Icon, anim } = APPLIANCE_META[section.id];
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-bold whitespace-nowrap text-[var(--text-primary)] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] sm:text-sm"
                    >
                      <AnimatedIcon
                        variant={anim}
                        className="text-[var(--brand-primary)]"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </AnimatedIcon>
                      <span>{t.appliancesShort[section.id]}</span>
                    </a>
                  );
                })}
              </nav>
            }
          />

          <Container>
            <ul className="grid gap-5 py-12 lg:grid-cols-3">
              {t.servicesPage.sections.map((section) => (
                <li
                  key={section.id}
                  id={section.id}
                  className="flex scroll-mt-28 flex-col rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
                >
                  <Link href={servicePaths[section.id]} className="group">
                    <Image
                      src={section.image}
                      alt={section.imageAlt}
                      width={480}
                      height={270}
                      className="aspect-video w-full rounded-2xl object-cover"
                    />
                    <h2 className="mt-5 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-primary)]">
                      {section.eyebrow}
                    </h2>
                  </Link>
                  <ul className="my-4 divide-y divide-[var(--border-subtle)]">
                    {section.offerings.map((item) => (
                      <li key={item.serviceType}>
                        <Link
                          href={`${servicePaths[section.id]}#${item.serviceType}`}
                          className="flex items-center justify-between gap-3 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--brand-primary)]"
                        >
                          {item.title}
                          <ArrowRight className="size-4 shrink-0" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={servicePaths[section.id]}
                    className="mt-auto"
                  >
                    {t.common.learnMore}
                  </ButtonLink>
                </li>
              ))}
            </ul>
          </Container>
        </>
      )}

      {t.servicesPage.sections
        .filter((section) => section.id === appliance)
        .map((section) => {
          const { icon: Icon, anim } = APPLIANCE_META[section.id];
          const sectionWaUrl = buildWhatsAppUrl(
            buildServiceWhatsAppMessage(
              t.appliances[section.id],
              undefined,
              locale,
            ),
          );

          return (
            <section
              key={section.id}
              id={section.id}
              className="section-py border-b border-[var(--border-subtle)] bg-[var(--bg-page)]"
            >
              <Container>
                <Link
                  href="/services"
                  className="mb-6 inline-block font-semibold text-[var(--brand-primary)]"
                >
                  &larr; {t.common.viewAllServices}
                </Link>
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="flex min-w-0 flex-col lg:order-last lg:col-span-7">
                    <p className="font-semibold text-[var(--brand-primary)]">
                      {section.eyebrow} &middot;{" "}
                      {locale === "ta" ? "சேலம்" : "Salem"}
                    </p>
                    <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                      {section.title}
                    </h1>
                    <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
                      {section.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <ShineButtonLink
                        href={`/contact?appliance=${section.id}`}
                        variant="primary"
                        size="md"
                        onClick={() =>
                          trackEvent("cta_click", {
                            location: "services_section_book",
                            appliance: section.id,
                          })
                        }
                      >
                        <span>{t.common.bookService}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </ShineButtonLink>
                      <ButtonLink
                        href={sectionWaUrl}
                        external
                        variant="whatsapp"
                        size="md"
                        onClick={() =>
                          trackWhatsAppClick("services_section", section.id)
                        }
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>{t.servicesPage.whatsappServiceCta}</span>
                      </ButtonLink>
                    </div>

                    <h2 className="sr-only">{t.nav.services}</h2>
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {section.offerings.map((offering, offerIdx) => {
                        const offerWaUrl = buildWhatsAppUrl(
                          buildServiceWhatsAppMessage(
                            t.appliances[section.id],
                            offering.title,
                            locale,
                          ),
                        );
                        return (
                          <div
                            key={offering.serviceType}
                            id={offering.serviceType}
                            className="scroll-mt-28"
                          >
                            <AnimatedCard
                              delay={Math.min(offerIdx * 0.06, 0.24)}
                              radius="1.25rem"
                              innerClassName="flex h-full flex-col p-5"
                            >
                              <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                                {offering.title}
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                                {offering.description}
                              </p>
                              <div className="mt-auto flex items-center gap-2 pt-5">
                                <ButtonLink
                                  href={`/contact?appliance=${section.id}&serviceType=${offering.serviceType}`}
                                  variant="outline"
                                  size="sm"
                                  className="flex-1 justify-between"
                                >
                                  <span>{offering.cta}</span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/btn:translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                </ButtonLink>
                                <a
                                  href={offerWaUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() =>
                                    trackWhatsAppClick(
                                      "services_offering",
                                      section.id,
                                      offering.serviceType,
                                    )
                                  }
                                  aria-label={`${t.servicesPage.whatsappServiceCta}: ${offering.title}`}
                                  className="btn-cta-sheen inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--whatsapp-accessible)] text-white shadow-xs transition-all hover:bg-[var(--whatsapp-accessible-hover)] hover:-translate-y-0.5 active:scale-95"
                                >
                                  <WhatsAppIcon className="h-4 w-4" />
                                </a>
                              </div>
                            </AnimatedCard>
                          </div>
                        );
                      })}
                    </div>
                    <nav aria-label={t.servicesPage.quickNavLabel} className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                      {t.servicesPage.sections.filter(({ id }) => id !== section.id).map(({ id, eyebrow }) => (
                        <Link key={id} href={servicePaths[id]} className="inline-flex min-h-11 items-center font-semibold text-[var(--brand-primary)] hover:underline">
                          {eyebrow} &rarr;
                        </Link>
                      ))}
                    </nav>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={MOTION_VIEWPORT}
                    transition={{ duration: 0.5, ease: MOTION_EASE }}
                    className="flex min-w-0 flex-col gap-5 lg:col-span-5"
                  >
                    <SpotlightCard radius="1.5rem">
                      <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-elevated)]">
                        <Image
                          src={section.image}
                          priority
                          alt={section.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                      </div>
                    </SpotlightCard>

                    {section.secondaryImage && (
                      <SpotlightCard radius="1.5rem">
                        <div className="group relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)]">
                          <Image
                            src={section.secondaryImage}
                            alt={section.secondaryImageAlt || section.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />
                        </div>
                      </SpotlightCard>
                    )}

                    <SpotlightCard
                      radius="1.5rem"
                      hoverLift={false}
                      innerClassName="p-5 sm:p-6"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                          <AnimatedIcon variant={anim}>
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </AnimatedIcon>
                        </span>
                        <h2 className="text-sm font-bold text-[var(--text-primary)]">
                          {section.commonIssuesTitle}
                        </h2>
                      </div>
                      <ul className="mt-4 flex flex-col gap-2.5 text-sm text-[var(--text-secondary)]">
                        {section.commonIssues.map((issue) => (
                          <li key={issue} className="flex items-start gap-2.5">
                            <AnimatedIcon
                              variant="check"
                              className="mt-0.5 text-[var(--brand-accent)]"
                            >
                              <CheckCircle2
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                            </AnimatedIcon>
                            <span>{issue}</span>
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>

                    <ApplianceVideoStrip appliance={section.id} />
                  </motion.div>

                </div>
              </Container>
            </section>
          );
        })}
      <section className="py-10">
        <Container>
          <h2 className="mb-3 text-xl font-bold">{t.home.whyChoose.coverageTitle}</h2>
          <ServiceAreas locale={locale} />
        </Container>
      </section>
    </>
  );
}
