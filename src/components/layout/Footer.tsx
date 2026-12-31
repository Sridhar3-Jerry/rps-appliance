"use client";

import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS_CONFIG } from "@/config/business";
import { NAV_ITEMS } from "@/config/navigation";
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
                  <span className="mt-1 block text-xs font-semibold text-[var(--brand-primary)]">
                    {t.common.salemVisit}
                  </span>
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

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 pr-16 text-xs text-[var(--text-muted)] sm:pr-20 md:flex-row md:items-center md:justify-between lg:pr-0">
          <p>{t.footer.copyright.replace("{year}", String(year))}</p>
          <p className="max-w-xl md:text-right">{t.footer.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
