"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "whatsapp"
  | "ghost"
  | "white";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "btn-cta-sheen btn-glow-ring bg-gradient-to-r from-[#0d52c7] via-[#1261dc] to-[#0a46b0] text-white shadow-[0_8px_24px_-8px_rgba(13,82,199,0.58)] hover:shadow-[0_12px_28px_-6px_rgba(14,165,233,0.48)] hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 active:scale-[0.97]",
  secondary:
    "btn-cta-sheen bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--border-subtle)] border border-[var(--border-subtle)] hover:border-[var(--brand-primary)]/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]",
  outline:
    "btn-cta-sheen border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:border-[var(--brand-primary)]/60 hover:bg-[var(--brand-primary-soft)]/55 hover:shadow-[0_6px_18px_-8px_rgba(13,82,199,0.3)] active:scale-[0.97]",
  whatsapp:
    "btn-cta-sheen btn-glow-ring bg-gradient-to-r from-[#16a34a] via-[#1aa84e] to-[#148f40] text-white shadow-[0_8px_24px_-8px_rgba(23,155,71,0.56)] hover:shadow-[0_12px_28px_-6px_rgba(37,211,102,0.5)] hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 active:scale-[0.97]",
  ghost:
    "bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] active:scale-[0.97]",
  white:
    "btn-cta-sheen bg-white text-[#082356] hover:bg-blue-50 shadow-[0_10px_28px_-10px_rgba(0,0,0,0.38)] hover:shadow-[0_14px_32px_-8px_rgba(125,211,252,0.4)] hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 active:scale-[0.97]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 sm:min-h-9 px-3.5 py-2 text-xs sm:text-sm gap-1.5",
  md: "min-h-11 px-4 sm:px-5 py-2.5 text-sm gap-2",
  lg: "min-h-12 px-5 sm:px-6 py-3 text-sm sm:text-[0.975rem] gap-2 sm:gap-2.5",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
  ambientShine = false
): string {
  return cn(
    "group/btn inline-flex items-center justify-center rounded-xl font-semibold text-center leading-snug whitespace-normal sm:whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)] disabled:pointer-events-none disabled:opacity-60 cursor-pointer select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    ambientShine && "btn-cta-ambient",
    className
  );
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  external?: boolean;
  ambientShine?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  ambientShine = false,
  onClick,
  ariaLabel,
}: ButtonLinkProps) {
  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
        aria-label={ariaLabel}
        className={buttonClasses(variant, size, className, ambientShine)}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={buttonClasses(variant, size, className, ambientShine)}
    >
      {children}
    </Link>
  );
}

/**
 * Emphasized button with periodic traveling shine sweep for primary conversion actions.
 */
export function ShineButtonLink(props: Omit<ButtonLinkProps, "ambientShine">) {
  return <ButtonLink {...props} ambientShine />;
}

interface ShineButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  ambientShine?: boolean;
}

export function ShineButton({
  variant = "primary",
  size = "md",
  ambientShine = true,
  className,
  children,
  ...rest
}: ShineButtonProps) {
  return (
    <button
      {...rest}
      className={buttonClasses(variant, size, className, ambientShine)}
    >
      {children}
    </button>
  );
}
