"use client";

import { Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { toTelHref } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useContactContext } from "@/providers/ContactContextProvider";
import { useLanguage } from "@/providers/LanguageProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";


export function FloatingContactButtons() {
  const { t } = useLanguage();
  const { activeAppliance, customWhatsappMessage } = useContactContext();

  const resolvedMessage =
    customWhatsappMessage ||
    (activeAppliance
      ? t.floating.whatsappApplianceMessage[activeAppliance]
      : t.floating.whatsappDefaultMessage);

  const whatsappUrl = buildWhatsAppUrl(
    [`*${BUSINESS_CONFIG.name}*`, resolvedMessage, t.floating.servicePromises].join("\n\n")
  );
  const telHref = toTelHref(BUSINESS_CONFIG.contact.phoneHref);

  const buttonClass =
    "flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 py-2 text-sm font-bold text-white transition-colors sm:text-base lg:size-14 lg:rounded-full lg:shadow-lg lg:ring-1 lg:ring-white/30";

  return (
    <div
      role="group"
      aria-label="Quick contact actions"
      className="fixed z-40 max-lg:inset-x-0 max-lg:bottom-0 max-lg:border-t max-lg:border-[var(--border-subtle)] max-lg:bg-[var(--bg-card)] max-lg:pt-2 max-lg:pb-[calc(0.5rem+env(safe-area-inset-bottom))] max-lg:shadow-[0_-3px_14px_rgba(0,0,0,0.08)] lg:right-6 lg:bottom-6 print:hidden"
    >
      <p className="mb-2 px-4 text-center text-xs font-semibold text-[var(--text-primary)] sm:text-sm lg:hidden">
        {t.floating.responsePromise}
      </p>
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-2 max-lg:pl-[max(1rem,env(safe-area-inset-left))] max-lg:pr-[max(1rem,env(safe-area-inset-right))] sm:gap-3 lg:flex lg:flex-col-reverse">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackWhatsAppClick("floating_button", activeAppliance ?? undefined)
          }
          aria-label={t.floating.whatsappAria}
          className={buttonClass + " bg-[#087c49] hover:bg-[#06683d]"}
        >
          <WhatsAppIcon className="size-5 shrink-0 lg:size-7" />
          <span className="lg:hidden">{t.floating.whatsappTooltip}</span>
        </a>
        <a
          href={telHref}
          onClick={() =>
            trackPhoneClick("floating_button", activeAppliance ?? undefined)
          }
          aria-label={t.floating.callAria}
          className={buttonClass + " bg-[#0d52c7] hover:bg-[#093f9c]"}
        >
          <Phone className="size-5 shrink-0 lg:size-6" aria-hidden="true" />
          <span className="lg:hidden">{t.floating.callTooltip}</span>
        </a>
      </div>
    </div>
  );
}
