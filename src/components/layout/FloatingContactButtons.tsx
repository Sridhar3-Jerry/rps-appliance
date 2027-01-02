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
    "flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 py-2 text-sm font-bold text-white transition-colors sm:text-base";

  return (
    <div
      role="group"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] container-safe-x pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-3px_14px_rgba(0,0,0,0.08)] print:hidden"
    >
      <p className="mb-2 text-center text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
        {t.floating.responsePromise}
      </p>
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-2 sm:gap-3">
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
          <WhatsAppIcon className="size-5 shrink-0" />
          {t.floating.whatsappTooltip}
        </a>
        <a
          href={telHref}
          onClick={() =>
            trackPhoneClick("floating_button", activeAppliance ?? undefined)
          }
          aria-label={t.floating.callAria}
          className={buttonClass + " bg-[#0d52c7] hover:bg-[#093f9c]"}
        >
          <Phone className="size-5 shrink-0" aria-hidden="true" />
          {t.floating.callTooltip}
        </a>
      </div>
    </div>
  );
}
