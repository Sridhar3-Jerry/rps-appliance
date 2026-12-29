"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { toTelHref } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useContactContext } from "@/providers/ContactContextProvider";
import { useLanguage } from "@/providers/LanguageProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Globally mounted floating Phone & WhatsApp contact buttons.
 * Permanently visible across all four pages and every viewport size (320px to 2560px+),
 * positioned vertically at the bottom-right corner with staggered bounce, pulse, glow,
 * and animated expandable tooltips.
 */
export function FloatingContactButtons() {
  const { t } = useLanguage();
  const { activeAppliance, customWhatsappMessage } = useContactContext();

  const resolvedMessage =
    customWhatsappMessage ||
    (activeAppliance
      ? t.floating.whatsappApplianceMessage[activeAppliance]
      : t.floating.whatsappDefaultMessage);

  const whatsappUrl = buildWhatsAppUrl(resolvedMessage);
  const telHref = toTelHref(BUSINESS_CONFIG.contact.phoneHref);

  return (
    <div
      className="floating-safe-pos fixed z-50 flex flex-col items-end gap-2.5 sm:gap-3.5"
      aria-label="Quick contact actions"
    >
      {/* Phone Call Floating Button (staggered bounce + subtle ring + pulse) */}
      <div className="animate-phone-bounce relative will-change-transform">
        <div className="animate-phone-pulse relative rounded-full">
          <motion.a
            href={telHref}
            onClick={() =>
              trackPhoneClick("floating_button", activeAppliance ?? undefined)
            }
            aria-label={t.floating.callAria}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.93 }}
            className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-[#1d6cf2] to-[#0d52c7] text-white shadow-[0_10px_28px_-6px_rgba(13,82,199,0.68),0_0_16px_rgba(56,189,248,0.28)] transition-all duration-250 hover:shadow-[0_14px_32px_-4px_rgba(14,165,233,0.72),0_0_22px_rgba(56,189,248,0.45)] sm:h-[52px] sm:w-[52px]"
          >
            {/* Animated tooltip */}
            <span className="pointer-events-none absolute right-[calc(100%+10px)] hidden translate-x-2 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-bold whitespace-nowrap text-[var(--text-primary)] opacity-0 shadow-[var(--shadow-elevated)] transition-all duration-250 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:inline-flex">
              {t.floating.callTooltip}
            </span>
            <Phone
              className="animate-phone-ring h-5 w-5 shrink-0 sm:h-[22px] sm:w-[22px]"
              aria-hidden="true"
            />
          </motion.a>
        </div>
      </div>

      {/* WhatsApp Floating Button (official green + staggered bounce + expanding pulse) */}
      <div className="animate-wa-bounce relative will-change-transform">
        <div className="animate-wa-pulse relative rounded-full">
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackWhatsAppClick(
                "floating_button",
                activeAppliance ?? undefined
              )
            }
            aria-label={t.floating.whatsappAria}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.93 }}
            className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-[#25D366] to-[#1da851] text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.72),0_0_18px_rgba(37,211,102,0.32)] transition-all duration-250 hover:shadow-[0_16px_34px_-4px_rgba(37,211,102,0.8),0_0_24px_rgba(37,211,102,0.48)] sm:h-[56px] sm:w-[56px]"
          >
            {/* Animated tooltip */}
            <span className="pointer-events-none absolute right-[calc(100%+10px)] hidden translate-x-2 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-bold whitespace-nowrap text-[var(--text-primary)] opacity-0 shadow-[var(--shadow-elevated)] transition-all duration-250 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:inline-flex">
              {t.floating.whatsappTooltip}
            </span>
            <WhatsAppIcon className="h-6 w-6 shrink-0 drop-shadow-xs sm:h-[27px] sm:w-[27px]" />
          </motion.a>
        </div>
      </div>
    </div>
  );
}
