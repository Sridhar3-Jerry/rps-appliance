"use client";

import { motion } from "framer-motion";
import { ChevronDown, Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS_CONFIG } from "@/config/business";
import { NAV_ITEMS } from "@/config/navigation";
import { serviceAreaGroups } from "@/config/service-areas";
import { trackPhoneClick } from "@/lib/analytics";
import { MOTION_VIEWPORT, staggerContainer, staggerItem } from "@/lib/motion";
import { toTelHref } from "@/lib/utils";
import { useLanguage } from "@/providers/LanguageProvider";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const { locale, t } = useLanguage();
  const year = new Date().getFullYear();
  const addressText =
    locale === "ta"
      ? BUSINESS_CONFIG.address.displayTa
      : BUSINESS_CONFIG.address.displayEn;
  const hours = BUSINESS_CONFIG.hours[locale];

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
      <Container className="py-10 pb-[max(9.5rem,calc(8rem+env(safe-area-inset-bottom)))] sm:py-16 sm:pb-24">
        <div className="mb-10 flex flex-col items-center gap-5 rounded-2xl bg-gradient-to-r from-[#0b3582] to-[#0957c7] px-5 py-6 text-center text-white sm:px-8 md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-3 md:flex-row md:gap-5">
            <Clock aria-hidden="true" className="h-12 w-12 shrink-0 rounded-full bg-white/15 p-2.5" />
            <h2 className="text-balance text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">
              {t.footer.coverage}{" "}
              <span className="text-amber-200">{t.footer.arrival}</span>
            </h2>
          </div>
          <a
            href={toTelHref(BUSINESS_CONFIG.contact.phoneHref)}
            onClick={() => trackPhoneClick("footer")}
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-5 py-3 text-[#0b3582] shadow-sm transition-colors hover:bg-blue-50"
          >
            <Phone aria-hidden="true" className="h-5 w-5" />
            <span className="text-left">
              <span className="block text-xs font-semibold">{t.common.callNow}</span>
              <span className="block font-bold">{BUSINESS_CONFIG.contact.phoneDisplay}</span>
            </span>
          </a>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={MOTION_VIEWPORT}
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12"
        >
          <motion.div variants={staggerItem} className="lg:col-span-4">
            <Link
              href="/"
              aria-label={t.common.brandName}
              className="inline-flex items-center focus-visible:rounded-xl"
            >
              <BrandMark
                variant="full"
                alt={t.common.brandName}
                className="h-13 sm:h-14"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {t.footer.description}
            </p>
            {BUSINESS_CONFIG.usingPlaceholderContacts && (
              <p className="mt-4 inline-flex items-center rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[0.72rem] font-medium text-amber-800 dark:text-amber-300">
                {t.footer.placeholderTag}
              </p>
            )}
          </motion.div>

          <motion.div variants={staggerItem} className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="mt-3 flex flex-col gap-1 text-sm sm:mt-4 sm:gap-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center transition-colors hover:text-[var(--brand-primary)] sm:min-h-0"
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={staggerItem} className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-3 flex flex-col gap-1 text-sm sm:mt-4 sm:gap-2.5">
              <li>
                <Link
                  href="/services/ac"
                  className="inline-flex min-h-9 items-center transition-colors hover:text-[var(--brand-primary)] sm:min-h-0"
                >
                  {t.footer.acService}
                </Link>
              </li>
              <li>
                <Link
                  href="/services/refrigerator"
                  className="inline-flex min-h-9 items-center transition-colors hover:text-[var(--brand-primary)] sm:min-h-0"
                >
                  {t.footer.fridgeService}
                </Link>
              </li>
              <li>
                <Link
                  href="/services/washing-machine"
                  className="inline-flex min-h-9 items-center transition-colors hover:text-[var(--brand-primary)] sm:min-h-0"
                >
                  {t.footer.washerService}
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={staggerItem} className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2.5">
                <AnimatedIcon variant="ring" className="mt-0.5 text-[var(--brand-primary)]">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                </AnimatedIcon>
                <a
                  href={toTelHref(BUSINESS_CONFIG.contact.phoneHref)}
                  onClick={() => trackPhoneClick("footer")}
                  className="transition-colors hover:text-[var(--brand-primary)]"
                >
                  {BUSINESS_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <AnimatedIcon variant="envelope" className="mt-0.5 text-[var(--brand-primary)]">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                </AnimatedIcon>
                <a
                  href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                  className="break-all transition-colors hover:text-[var(--brand-primary)]"
                >
                  {BUSINESS_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <AnimatedIcon variant="pin" className="mt-0.5 text-[var(--brand-primary)]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                </AnimatedIcon>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_CONFIG.address.displayEn)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-dotted underline-offset-4 hover:text-[var(--brand-primary)]"
                >
                  {addressText}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <AnimatedIcon variant="calendar" className="mt-0.5 text-[var(--brand-primary)]">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                </AnimatedIcon>
                <span className="flex flex-col gap-0.5">
                  {hours.map((entry) => (
                    <span key={entry.day}>
                      {entry.day}: {entry.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <section
          aria-labelledby="footer-service-areas"
          className="mt-10 border-t border-[var(--border-subtle)] pt-7"
        >
          <h2
            id="footer-service-areas"
            className="flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]"
          >
            <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--brand-primary)]" />
            {t.home.whyChoose.coverageTitle}
          </h2>
          <div className="mt-5 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
            {serviceAreaGroups.map(({ title, areas }) => (
              <details key={title.en} name="footer-areas" className="group">
                <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold leading-6 text-[var(--text-primary)] hover:text-[var(--brand-primary)] focus-visible:outline-2 focus-visible:outline-[var(--brand-primary)] group-open:text-[var(--brand-primary)] sm:px-5 [&::-webkit-details-marker]:hidden">
                  {title[locale]}
                  <span className="ml-auto rounded-full bg-[var(--bg-subtle)] px-2.5 text-xs leading-6 tabular-nums">
                    {areas.length}
                  </span>
                  <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
                </summary>
                <ul className="grid gap-x-4 gap-y-2 px-4 pb-5 text-sm leading-6 break-words sm:grid-cols-3 sm:px-5 lg:grid-cols-4">
                  {areas.map((area) => (
                    <li key={area.en}>{area[locale]}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <p className="mt-5 text-sm leading-relaxed">{t.aboutPage.coverage.subtitle}</p>
        </section>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 pr-16 text-xs text-[var(--text-muted)] sm:pr-20 md:flex-row md:items-center md:justify-between lg:pr-0">
          <p>{t.footer.copyright.replace("{year}", String(year))}</p>
          <p className="max-w-xl md:text-right">{t.footer.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
