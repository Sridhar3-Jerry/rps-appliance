"use client";

import { servicePaths } from "@/config/service-paths";
import {
  ArrowRight,
  Check,
  Fan,
  ThermometerSnowflake,
  Waves,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { trackEvent, trackWhatsAppClick } from "@/lib/analytics";
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import type { ApplianceKey } from "@/types";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import {
  AnimatedIcon,
  type AnimatedIconVariant,
} from "@/components/ui/AnimatedIcon";
import { ButtonLink, ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const APPLIANCE_META: Record<
  ApplianceKey,
  { icon: typeof Fan; anim: AnimatedIconVariant }
> = {
  ac: { icon: Fan, anim: "fan" },
  refrigerator: { icon: ThermometerSnowflake, anim: "snowflake" },
  "washing-machine": { icon: Waves, anim: "cooling" },
};

export function ServiceCardsSection() {
  const { locale, t } = useLanguage();
  const [featured, ...secondary] = t.home.services.items;

  return (
    <section className="section-py bg-[var(--bg-subtle)]">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t.home.services.eyebrow}
            title={t.home.services.title}
            subtitle={t.home.services.subtitle}
          />
          <Link
            href="/services"
            className="group inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)] transition-colors hover:text-[var(--brand-primary-hover)]"
          >
            <span>{t.common.viewAllServices}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:gap-7">
          {/* Asymmetric Featured Horizontal Showcase (AC) */}
          {featured &&
            (() => {
              const { icon: Icon, anim } = APPLIANCE_META[featured.key];
              const waUrl = buildWhatsAppUrl(
                buildServiceWhatsAppMessage(
                  t.appliances[featured.key],
                  undefined,
                  locale
                )
              );
              return (
                <AnimatedCard
                  radius="1.75rem"
                  innerClassName="group grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-elevated)] lg:col-span-6 lg:aspect-auto lg:min-h-[390px]">
                    <Image
                      src={featured.image}
                      alt={featured.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#07101f]/25 via-transparent to-transparent"
                    />
                    <span className="glass-surface absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap text-[var(--text-primary)] shadow-sm">
                      <AnimatedIcon
                        variant={anim}
                        className="text-[var(--brand-primary)]"
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </AnimatedIcon>
                      {featured.tag}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:col-span-6 lg:p-10">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] shadow-xs">
                        <AnimatedIcon variant={anim} glow>
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </AnimatedIcon>
                      </span>
                      <h3 className="fluid-h3 font-extrabold text-[var(--text-primary)]">
                        {featured.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.98rem]">
                      {featured.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-secondary)]">
                      {featured.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <AnimatedIcon
                            variant="check"
                            className="mt-0.5 text-[var(--brand-primary)]"
                          >
                            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </AnimatedIcon>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5">
                      <p className="text-[0.72rem] font-bold tracking-wide text-[var(--text-muted)] uppercase">
                        {t.home.services.commonLabel}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {featured.commonIssues.map((issue) => (
                          <span
                            key={issue}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                          >
                            {issue}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:mt-7 sm:flex sm:flex-wrap">
                      <ShineButtonLink
                        href={`/contact?appliance=${featured.key}`}
                        variant="primary"
                        size="md"
                        onClick={() =>
                          trackEvent("cta_click", {
                            location: "home_service_card",
                            appliance: featured.key,
                          })
                        }
                        className="w-full sm:w-auto"
                      >
                        <span>{featured.cta}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </ShineButtonLink>
                      <ButtonLink
                        href={waUrl}
                        external
                        variant="whatsapp"
                        size="md"
                        onClick={() =>
                          trackWhatsAppClick("home_service_card", featured.key)
                        }
                        className="w-full sm:w-auto"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{t.home.services.whatsappCta}</span>
                      </ButtonLink>
                      <ButtonLink
                        href={servicePaths[featured.key]}
                        variant="outline"
                        size="md"
                        className="col-span-full w-full sm:col-auto sm:w-auto"
                      >
                        <span>{t.common.learnMore}</span>
                      </ButtonLink>
                    </div>
                  </div>
                </AnimatedCard>
              );
            })()}

          {/* Secondary asymmetric pair (Refrigerator + Washing Machine) */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {secondary.map((service, index) => {
              const { icon: Icon, anim } = APPLIANCE_META[service.key];
              const waUrl = buildWhatsAppUrl(
                buildServiceWhatsAppMessage(
                  t.appliances[service.key],
                  undefined,
                  locale
                )
              );

              return (
                <AnimatedCard
                  key={service.key}
                  delay={0.06 + index * 0.08}
                  radius="1.75rem"
                  innerClassName="group flex h-full flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <span className="glass-surface absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap text-[var(--text-primary)] shadow-sm">
                      <AnimatedIcon
                        variant={anim}
                        className="text-[var(--brand-primary)]"
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </AnimatedIcon>
                      {service.tag}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                        <AnimatedIcon variant={anim} glow>
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </AnimatedIcon>
                      </span>
                      <h3 className="fluid-h3 font-extrabold text-[var(--text-primary)]">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {service.description}
                    </p>

                    <ul className="mt-4 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-secondary)]">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <AnimatedIcon
                            variant="check"
                            className="mt-0.5 text-[var(--brand-primary)]"
                          >
                            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </AnimatedIcon>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.commonIssues.map((issue) => (
                        <span
                          key={issue}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                        >
                          {issue}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto grid grid-cols-1 gap-2.5 pt-6 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap">
                      <ShineButtonLink
                        href={`/contact?appliance=${service.key}`}
                        variant="primary"
                        size="sm"
                        onClick={() =>
                          trackEvent("cta_click", {
                            location: "home_service_card",
                            appliance: service.key,
                          })
                        }
                        className="w-full sm:flex-1"
                      >
                        <span>{service.cta}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </ShineButtonLink>
                      <ButtonLink
                        href={waUrl}
                        external
                        variant="whatsapp"
                        size="sm"
                        onClick={() =>
                          trackWhatsAppClick("home_service_card", service.key)
                        }
                        className="w-full sm:w-auto"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{t.common.whatsappUs}</span>
                      </ButtonLink>
                      <ButtonLink
                        href={servicePaths[service.key]}
                        variant="outline"
                        size="sm"
                        className="col-span-full w-full sm:col-auto sm:w-auto"
                      >
                        <span>{t.common.learnMore}</span>
                      </ButtonLink>
                    </div>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
