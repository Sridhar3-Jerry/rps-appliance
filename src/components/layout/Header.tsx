"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BUSINESS_CONFIG } from "@/config/business";
import { NAV_ITEMS } from "@/config/navigation";
import { trackPhoneClick } from "@/lib/analytics";
import { MOTION_SPRING } from "@/lib/motion";
import { cn, toTelHref } from "@/lib/utils";
import { useLanguage } from "@/providers/LanguageProvider";
import { BrandMark } from "@/components/ui/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b bg-[var(--header-bg)] pt-[env(safe-area-inset-top)] backdrop-blur-xl transition-all duration-200",
          scrolled
            ? "border-[var(--border-subtle)] shadow-[0_8px_24px_-18px_rgba(9,24,48,0.28)]"
            : "border-transparent"
        )}
      >
        <Container className="flex h-[64px] items-center justify-between gap-2 sm:h-[76px] sm:gap-3">
          <Link
            href="/"
            aria-label={t.common.brandName}
            className="group flex min-w-0 shrink items-center focus-visible:rounded-xl sm:shrink-0"
          >
            <span className="inline-flex items-center xl:hidden">
              <BrandMark
                variant="mark"
                priority
                alt={t.common.brandName}
                className="h-10 transition-transform duration-200 group-hover:scale-[1.02] sm:h-12"
              />
            </span>
            <span className="hidden items-center xl:inline-flex">
              <BrandMark
                variant="full"
                priority
                alt={t.common.brandName}
                className="h-[54px] transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-2xl border border-[var(--border-subtle)]/80 bg-[var(--bg-subtle)]/70 p-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                    isActive
                      ? "text-[var(--brand-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-active-nav"
                      transition={MOTION_SPRING}
                      className="absolute inset-0 -z-10 rounded-xl bg-[var(--bg-card)] shadow-[0_2px_10px_-4px_rgba(13,82,199,0.28)] ring-1 ring-[var(--border-subtle)]"
                    />
                  )}
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden items-center gap-2 lg:flex">
              <LanguageSwitcher />
              <ThemeToggle />
              <ButtonLink
                href={toTelHref(BUSINESS_CONFIG.contact.phoneHref)}
                variant="primary"
                size="sm"
                onClick={() => trackPhoneClick("header")}
                className="ml-1"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.common.callNow}</span>
              </ButtonLink>
            </div>

            <div className="flex items-center gap-1.5 lg:hidden">
              <button
                type="button"
                onClick={() => setLocale(locale === "en" ? "ta" : "en")}
                aria-label={t.common.languageLabel}
                title={t.common.languageLabel}
                lang={locale === "en" ? "ta" : "en"}
                className="inline-flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 text-xs font-bold text-[var(--brand-primary)] transition-colors hover:border-[var(--brand-primary)]"
              >
                {locale === "en" ? "த" : "EN"}
              </button>
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? t.common.closeMenu : t.common.toggleMenu}
                aria-expanded={menuOpen}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={menuOpen ? "close" : "menu"}
                    initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    {menuOpen ? (
                      <X className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Menu className="h-5 w-5" aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </Container>

        <ScrollProgressBar />
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
