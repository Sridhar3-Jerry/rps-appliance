"use client";

import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  trackEvent,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/analytics";
import { toTelHref } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import { SpotlightCard } from "@/components/ui/AnimatedCard";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { ButtonLink, ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AirflowBackground } from "@/components/ui/MotionPrimitives";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function ContactCtaSection() {
  const { t } = useLanguage();
  const telHref = toTelHref(BUSINESS_CONFIG.contact.phoneHref);
  const whatsappUrl = buildWhatsAppUrl(t.floating.whatsappDefaultMessage);

  return (
    <section className="section-py-tight bg-[var(--bg-page)]">
      <Container>
        <Reveal>
          <SpotlightCard
            darkSurface
            active
            hoverLift={false}
            radius="2rem"
            innerClassName="relative px-5 py-8 text-white shadow-[var(--shadow-elevated)] sm:px-10 sm:py-14 lg:px-14 lg:py-16"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
            />
            <AirflowBackground subtle />

            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-100">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-sky-300"
                  />
                  {t.cta.eyebrow}
                </span>
                <h2 className="fluid-h2 mt-3.5 font-extrabold text-white text-balance">
                  {t.cta.title}
                </h2>
                <p className="fluid-lead mt-3 max-w-xl text-blue-100/90 text-pretty">
                  {t.cta.subtitle}
                </p>
                <p className="mt-3 text-xs font-medium text-sky-200/85">
                  {t.cta.microcopy}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0 lg:flex-col xl:flex-row [&>a]:w-full sm:[&>a]:w-auto">
                <ShineButtonLink
                  href="/contact"
                  variant="white"
                  size="lg"
                  onClick={() =>
                    trackEvent("cta_click", { location: "bottom_cta_book" })
                  }
                >
                  <span>{t.cta.primaryButton}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </ShineButtonLink>
                <ShineButtonLink
                  href={whatsappUrl}
                  external
                  variant="whatsapp"
                  size="lg"
                  onClick={() => trackWhatsAppClick("bottom_cta")}
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{t.cta.whatsappButton}</span>
                </ShineButtonLink>
                <ButtonLink
                  href={telHref}
                  variant="outline"
                  size="lg"
                  onClick={() => trackPhoneClick("bottom_cta")}
                  className="border-white/35 bg-transparent text-white hover:border-white/60 hover:bg-white/10"
                >
                  <AnimatedIcon variant="ring">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </AnimatedIcon>
                  <span>{t.cta.secondaryButton}</span>
                </ButtonLink>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </Container>
    </section>
  );
}

export { ContactCtaSection as ContactCTA };
