"use client";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqSchema } from "@/lib/faq-schema";
import type { ApplianceKey } from "@/types";
import { Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { toTelHref } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import { Accordion } from "@/components/ui/Accordion";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FaqSection({ appliance }: { appliance?: ApplianceKey }) {
  const { t } = useLanguage();
  const items = appliance ? t.servicesPage.faqs[appliance] : t.home.faq.items;
  const telHref = toTelHref(BUSINESS_CONFIG.contact.phoneHref);
  const whatsappUrl = buildWhatsAppUrl(
    appliance ? t.floating.whatsappApplianceMessage[appliance] : t.floating.whatsappDefaultMessage
  );

  return (
    <section className="section-py border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
      <JsonLd data={buildFaqSchema(items)} />
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <SectionHeading
              eyebrow={t.home.faq.eyebrow}
              title={t.home.faq.title}
              subtitle={t.home.faq.subtitle}
            />

            <AnimatedCard delay={0.08} radius="1.5rem" innerClassName="p-6">
              <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                {t.home.faq.helpCardTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t.home.faq.helpCardSubtitle}
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <ShineButtonLink
                  href={telHref}
                  variant="primary"
                  size="sm"
                  onClick={() => trackPhoneClick("faq_card")}
                  className="w-full"
                >
                  <AnimatedIcon variant="ring">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </AnimatedIcon>
                  <span>{t.common.callNow}</span>
                </ShineButtonLink>
                <ShineButtonLink
                  href={whatsappUrl}
                  external
                  variant="whatsapp"
                  size="sm"
                  onClick={() => trackWhatsAppClick("faq_card")}
                  className="w-full"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.common.chatOnWhatsapp}</span>
                </ShineButtonLink>
              </div>
            </AnimatedCard>
          </div>

          <Reveal className="lg:col-span-8" delay={0.1}>
            <Accordion items={items} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
