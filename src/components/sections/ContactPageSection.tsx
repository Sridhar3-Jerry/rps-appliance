"use client";

import { motion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  Headphones,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Suspense } from "react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  trackGoogleReviewClick,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/analytics";
import { MOTION_EASE } from "@/lib/motion";
import { toTelHref } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import { SpotlightCard } from "@/components/ui/AnimatedCard";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { ButtonLink, ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoogleGIcon } from "@/components/ui/GoogleBrandMark";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { EnquiryForm } from "./EnquiryForm";
import { PageHero } from "./PageHero";

export function ContactPageSection() {
  const { locale, t } = useLanguage();
  const telHref = toTelHref(BUSINESS_CONFIG.contact.phoneHref);
  const whatsappUrl = buildWhatsAppUrl(t.floating.whatsappDefaultMessage);
  const addressText =
    locale === "ta"
      ? BUSINESS_CONFIG.address.displayTa
      : BUSINESS_CONFIG.address.displayEn;
  const hours = BUSINESS_CONFIG.hours[locale];
  const serviceAreas = BUSINESS_CONFIG.serviceAreas[locale];
  const hasVerifiedGoogleUrl = Boolean(
    BUSINESS_CONFIG.google.reviewsUrl || BUSINESS_CONFIG.google.writeReviewUrl
  );

  return (
    <>
      <PageHero
        eyebrow={t.contactPage.hero.eyebrow}
        title={t.contactPage.hero.title}
        subtitle={t.contactPage.hero.subtitle}
        imageSrc="/images/hero-contact.jpg"
        imageAlt={t.contactPage.hero.imageAlt}
        imagePosition="top"
        badgeIcon={
          <AnimatedIcon variant="headset" glow>
            <Headphones className="h-5 w-5" aria-hidden="true" />
          </AnimatedIcon>
        }
        badgeTitle={t.contactPage.hero.badgeTitle}
        badgeSubtitle={t.contactPage.hero.badgeSubtitle}
        actions={
          <>
            <ShineButtonLink
              href={telHref}
              variant="primary"
              size="lg"
              onClick={() => trackPhoneClick("contact_hero")}
            >
              <AnimatedIcon variant="ring">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </AnimatedIcon>
              <span>{t.contactPage.info.callCta}</span>
            </ShineButtonLink>
            <ShineButtonLink
              href={whatsappUrl}
              external
              variant="whatsapp"
              size="lg"
              onClick={() => trackWhatsAppClick("contact_hero")}
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{t.contactPage.info.whatsappCta}</span>
            </ShineButtonLink>
          </>
        }
      />

      <section className="section-py bg-[var(--bg-page)]">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.05, ease: MOTION_EASE }}
              className="lg:col-span-7"
            >
              <Suspense
                fallback={
                  <div className="h-[560px] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]" />
                }
              >
                <EnquiryForm />
              </Suspense>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: MOTION_EASE }}
              className="flex flex-col gap-6 lg:col-span-5"
            >
              <SpotlightCard
                radius="1.75rem"
                hoverLift={false}
                innerClassName="bg-[var(--bg-subtle)] p-5 sm:p-8"
              >
                <h2 className="fluid-h3 font-extrabold text-[var(--text-primary)]">
                  {t.contactPage.info.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t.contactPage.info.subtitle}
                </p>

                <div className="mt-6 flex flex-col gap-3.5">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--brand-primary)]/40">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                      <AnimatedIcon variant="ring">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </AnimatedIcon>
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-muted)]">
                        {t.contactPage.info.phoneLabel}
                      </p>
                      <a
                        href={telHref}
                        onClick={() => trackPhoneClick("contact_card")}
                        className="mt-0.5 inline-flex min-h-9 items-center text-base font-bold text-[var(--text-primary)] hover:text-[var(--brand-primary)] sm:min-h-0"
                      >
                        {BUSINESS_CONFIG.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-emerald-500/45">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-[#179b47] dark:text-[#4ade80]">
                      <AnimatedIcon variant="pulse">
                        <WhatsAppIcon className="h-5 w-5" />
                      </AnimatedIcon>
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-muted)]">
                        {t.contactPage.info.whatsappLabel}
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick("contact_card")}
                        className="mt-0.5 inline-flex min-h-9 items-center text-base font-bold text-[var(--text-primary)] hover:text-[#179b47] sm:min-h-0"
                      >
                        {BUSINESS_CONFIG.contact.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--brand-primary)]/40">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                      <AnimatedIcon variant="envelope">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </AnimatedIcon>
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-muted)]">
                        {t.contactPage.info.emailLabel}
                      </p>
                      <a
                        href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                        className="mt-0.5 block break-all text-sm font-bold text-[var(--text-primary)] hover:text-[var(--brand-primary)]"
                      >
                        {BUSINESS_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--brand-primary)]/40">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                      <AnimatedIcon variant="pin">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </AnimatedIcon>
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-muted)]">
                        {t.contactPage.info.addressLabel}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-[var(--text-primary)]">
                        {addressText}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--brand-primary)]/40">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                      <AnimatedIcon variant="calendar">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      </AnimatedIcon>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[var(--text-muted)]">
                        {t.contactPage.info.hoursLabel}
                      </p>
                      <ul className="mt-1.5 flex flex-col gap-1 text-sm text-[var(--text-primary)]">
                        {hours.map((entry) => (
                          <li
                            key={entry.day}
                            className="flex flex-wrap justify-between gap-x-2"
                          >
                            <span className="font-semibold">{entry.day}</span>
                            <span className="text-[var(--text-secondary)]">
                              {entry.time}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 min-[400px]:flex-row">
                  <ShineButtonLink
                    href={telHref}
                    variant="primary"
                    size="md"
                    onClick={() => trackPhoneClick("contact_info")}
                    className="flex-1"
                  >
                    <AnimatedIcon variant="ring">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </AnimatedIcon>
                    <span>{t.contactPage.info.callCta}</span>
                  </ShineButtonLink>
                  <ShineButtonLink
                    href={whatsappUrl}
                    external
                    variant="whatsapp"
                    size="md"
                    onClick={() => trackWhatsAppClick("contact_info")}
                    className="flex-1"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{t.contactPage.info.whatsappCta}</span>
                  </ShineButtonLink>
                </div>
              </SpotlightCard>

              <SpotlightCard
                radius="1.75rem"
                hoverLift={false}
                innerClassName="p-6"
              >
                <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                  {t.contactPage.info.areasLabel}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                {hasVerifiedGoogleUrl && (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
                    {BUSINESS_CONFIG.google.reviewsUrl && (
                      <ButtonLink
                        href={BUSINESS_CONFIG.google.reviewsUrl}
                        external
                        variant="outline"
                        size="sm"
                        onClick={() => trackGoogleReviewClick("view")}
                      >
                        <GoogleGIcon className="h-4 w-4" />
                        <span>{t.home.reviews.viewAllCta}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </ButtonLink>
                    )}
                    {BUSINESS_CONFIG.google.writeReviewUrl && (
                      <ButtonLink
                        href={BUSINESS_CONFIG.google.writeReviewUrl}
                        external
                        variant="ghost"
                        size="sm"
                        onClick={() => trackGoogleReviewClick("leave")}
                      >
                        <span>{t.home.reviews.leaveReviewCta}</span>
                      </ButtonLink>
                    )}
                  </div>
                )}

                {BUSINESS_CONFIG.usingPlaceholderContacts && (
                  <p className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
                    {t.contactPage.info.serviceAreasNote}
                  </p>
                )}
              </SpotlightCard>
            </motion.aside>
          </div>
        </Container>
      </section>
    </>
  );
}
