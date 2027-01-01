"use client";

import Image from "next/image";
import { BUSINESS_CONFIG } from "@/config/business";
import { useLanguage } from "@/providers/LanguageProvider";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Container } from "@/components/ui/Container";

import acNotWorkingImage from "../../../public/images/ac-not-working.webp";
import acRepairImage from "../../../public/images/ac-repair.webp";
import singleDoorImage from "../../../public/images/single-door.webp";
import topLoadImage from "../../../public/images/top-load.webp";
import acFittingImage from "../../../public/images/ac-fitting.webp";
import acRemovalImage from "../../../public/images/ac-removal.webp";

const services = [
  {
    image: acNotWorkingImage,
    en: "AC not working? We’ll fix it for you.",
    ta: "ஏசி இயங்கவில்லையா? நாங்கள் சரி செய்கிறோம்.",
    request: { en: "an AC that won’t turn on", ta: "இயங்காத ஏசியைப் பழுதுபார்க்கும்" },
  },
  {
    image: acRepairImage,
    en: "AC not cooling? We’ll fix it for you.",
    ta: "ஏசியில் குளிர்ச்சி இல்லையா? நாங்கள் சரி செய்கிறோம்.",
    request: { en: "an AC that isn’t cooling", ta: "குளிர்ச்சி தராத ஏசியைப் பழுதுபார்க்கும்" },
  },
  { image: singleDoorImage, en: "Single-door fridge repair", ta: "ஒற்றைக் கதவு ஃப்ரிட்ஜ் பழுதுபார்ப்பு" },
  { image: topLoadImage, en: "Top-load washing machine service", ta: "டாப் லோடு வாஷிங் மெஷின் சர்வீஸ்" },
  { image: acFittingImage, en: "AC installation", ta: "ஏசி பொருத்துதல்" },
  { image: acRemovalImage, en: "AC uninstallation", ta: "ஏசி அகற்றுதல்" },
];

export function ServiceGallery() {
  const { locale, t } = useLanguage();
  return (
    <section className="section-py bg-[var(--bg-page)]">
      <Container>
        <h2 className="fluid-h3 font-extrabold text-[var(--text-primary)]">
          {locale === "ta" ? "எந்த சேவை வேண்டும்?" : "Which service do you need?"}
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
          {services.map((service) => {
            const title = service.request?.[locale] ?? service[locale];
            const message = locale === "ta"
              ? `வணக்கம் AC Service Salem, எனக்கு “${title}” சேவை தேவை. எப்போது வர முடியும்?`
              : `Hello AC Service Salem, I need help with ${title}. When is a technician available?`;
            return (
              <a key={service.image.src} href={buildWhatsAppUrl(message)}
                target="_blank" rel="noopener noreferrer"
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-shadow hover:shadow-lg">
                <Image src={service.image} alt=""
                  sizes="(max-width: 767px) 50vw, 33vw" className="w-full" />
                <h3 className="flex-1 p-3 text-sm font-bold text-[var(--text-primary)] [overflow-wrap:anywhere] sm:p-5 sm:text-lg">{service[locale]}</h3>
                <span className="flex items-center gap-2 px-3 pb-4 text-xs font-semibold text-[var(--brand-primary)] group-hover:underline sm:px-5 sm:text-sm">
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {t.common.whatsappUs}
                </span>
              </a>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <h3 className="text-lg font-bold text-[var(--text-primary)]">
            {locale === "ta" ? "நாங்கள் சேவை செய்யும் ஏசி பிராண்டுகள்" : "AC brands we service"}
          </h3>
          <ul className="mx-auto mt-3 flex max-w-3xl flex-wrap justify-center gap-2">
            {BUSINESS_CONFIG.brandsServiced.map((brand) => (
              <li key={brand} className="whitespace-nowrap rounded-full border border-[var(--border-subtle)] px-3 py-1 text-sm font-medium text-[var(--text-secondary)]">
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
