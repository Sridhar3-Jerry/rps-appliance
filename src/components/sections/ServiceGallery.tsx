"use client";

import Image from "next/image";
import { useLanguage } from "@/providers/LanguageProvider";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Container } from "@/components/ui/Container";

const services = [
  { image: "single-door", en: "Single-door fridge repair", ta: "ஒற்றைக் கதவு ஃப்ரிட்ஜ் பழுதுபார்ப்பு" },
  { image: "top-load", en: "Top-load washing machine service", ta: "டாப் லோடு வாஷிங் மெஷின் சர்வீஸ்" },
  { image: "ac-fitting", en: "AC installation", ta: "ஏசி பொருத்துதல்" },
  { image: "ac-removal", en: "AC uninstallation", ta: "ஏசி அகற்றுதல்" },
];

export function ServiceGallery() {
  const { locale, t } = useLanguage();
  return (
    <section className="section-py bg-[var(--bg-page)]">
      <Container>
        <h2 className="fluid-h3 font-extrabold text-[var(--text-primary)]">
          {locale === "ta" ? "எந்த சேவை வேண்டும்?" : "Which service do you need?"}
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {services.map((service) => {
            const title = service[locale];
            const message = locale === "ta"
              ? `வணக்கம் RPS Appliances, எனக்கு “${title}” சேவை தேவை. எப்போது வர முடியும்?`
              : `Hello RPS Appliances, I need help with ${title}. When is a technician available?`;
            return (
              <a key={service.image} href={buildWhatsAppUrl(message)}
                target="_blank" rel="noopener noreferrer"
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-shadow hover:shadow-lg">
                <Image src={`/images/${service.image}.webp`} alt="" width={1080} height={1080}
                  sizes="(max-width: 1023px) 50vw, 25vw" className="w-full" />
                <h3 className="flex-1 p-3 text-sm font-bold text-[var(--text-primary)] [overflow-wrap:anywhere] sm:p-5 sm:text-lg">{title}</h3>
                <span className="flex items-center gap-2 px-3 pb-4 text-xs font-semibold text-[var(--brand-primary)] group-hover:underline sm:px-5 sm:text-sm">
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {t.common.whatsappUs}
                </span>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
