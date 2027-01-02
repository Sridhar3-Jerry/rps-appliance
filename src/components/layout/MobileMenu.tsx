"use client";

import { isServicePath } from "@/config/service-paths";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { BUSINESS_CONFIG } from "@/config/business";
import { NAV_ITEMS } from "@/config/navigation";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { MOTION_EASE } from "@/lib/motion";
import { cn, toTelHref } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import { BrandMark } from "@/components/ui/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const whatsappUrl = buildWhatsAppUrl(t.floating.whatsappDefaultMessage);
  const telHref = toTelHref(BUSINESS_CONFIG.contact.phoneHref);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.common.brandName}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: MOTION_EASE }}
            className="fixed inset-y-0 right-0 flex h-[100dvh] w-[min(88vw,340px)] flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl"
          >
            <div className="pt-safe flex items-center justify-between border-b border-[var(--border-subtle)] px-5 pb-4">
              <Link
                href="/"
                onClick={onClose}
                aria-label={t.common.brandName}
                className="flex min-w-0 items-center focus-visible:rounded-xl"
              >
                <BrandMark
                  variant="mark"
                  alt={t.common.brandName}
                  className="h-14 sm:h-16"
                />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.common.closeMenu}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-5"
              aria-label="Mobile"
            >
              <ul className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href) || (item.href === "/services" && isServicePath(pathname));
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: 0.04 + idx * 0.045,
                        ease: MOTION_EASE,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-semibold transition-colors",
                          isActive
                            ? "bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]"
                            : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                        )}
                      >
                        <span>{t.nav[item.key]}</span>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4 transition-transform",
                            isActive
                              ? "text-[var(--brand-primary)]"
                              : "text-[var(--text-muted)]"
                          )}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3">
                <div className="flex-1">
                  <LanguageSwitcher compact />
                </div>
                <ThemeToggle />
              </div>

              <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--brand-primary-soft)]/55 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                {t.home.hero.microcopy}
              </div>
            </nav>

            <div className="pb-safe flex flex-col gap-2.5 border-t border-[var(--border-subtle)] px-4 pt-4">
              <ButtonLink
                href={whatsappUrl}
                external
                variant="whatsapp"
                size="md"
                onClick={() => {
                  trackWhatsAppClick("mobile_menu");
                  onClose();
                }}
                className="w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t.common.chatOnWhatsapp}</span>
              </ButtonLink>
              <ButtonLink
                href={telHref}
                variant="primary"
                size="md"
                onClick={() => {
                  trackPhoneClick("mobile_menu");
                  onClose();
                }}
                className="w-full"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.callNow}</span>
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
