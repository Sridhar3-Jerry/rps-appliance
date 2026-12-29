"use client";

import { motion } from "framer-motion";
import { MOTION_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/LanguageProvider";

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.common.languageLabel}
      className={cn(
        "relative inline-flex h-9 shrink-0 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-0.5 text-xs font-semibold",
        compact && "w-full"
      )}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={cn(
          "relative z-10 h-full cursor-pointer rounded-[9px] px-2.5 transition-colors duration-200",
          compact && "flex-1",
          locale === "en"
            ? "text-[var(--brand-primary)]"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        )}
      >
        {locale === "en" && (
          <motion.span
            layoutId={compact ? "lang-pill-mobile" : "lang-pill-desktop"}
            transition={MOTION_SPRING}
            className="absolute inset-0 -z-10 rounded-[9px] bg-[var(--bg-card)] shadow-xs"
          />
        )}
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("ta")}
        aria-pressed={locale === "ta"}
        lang="ta"
        className={cn(
          "relative z-10 h-full cursor-pointer rounded-[9px] px-2.5 transition-colors duration-200",
          compact && "flex-1",
          locale === "ta"
            ? "text-[var(--brand-primary)]"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        )}
      >
        {locale === "ta" && (
          <motion.span
            layoutId={compact ? "lang-pill-mobile" : "lang-pill-desktop"}
            transition={MOTION_SPRING}
            className="absolute inset-0 -z-10 rounded-[9px] bg-[var(--bg-card)] shadow-xs"
          />
        )}
        தமிழ்
      </button>
    </div>
  );
}
