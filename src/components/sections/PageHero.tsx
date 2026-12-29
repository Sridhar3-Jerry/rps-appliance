"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { MOTION_EASE, heroTextItem } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import {
  AirflowBackground,
  FloatingBadge,
} from "@/components/ui/MotionPrimitives";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: "top" | "center";
  badgeIcon?: ReactNode;
  badgeTitle?: string;
  badgeSubtitle?: string;
  actions?: ReactNode;
  bottomSlot?: ReactNode;
  className?: string;
}

/**
 * Reusable, responsive editorial hero component for secondary pages
 * (Services, About Us, Contact Us) with unique imagery, subtle parallax,
 * staggered reveals, airflow lighting background, and floating glass badge.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  imagePosition = "center",
  badgeIcon,
  badgeTitle,
  badgeSubtitle,
  actions,
  bottomSlot,
  className,
}: PageHeroProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReduced ? 0 : 32]
  );

  return (
    <section
      ref={ref}
      className={cn(
        "bg-cooling-grid relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-8 sm:py-14 lg:py-18",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_80%_30%,var(--brand-primary-soft),transparent_72%)]"
      />
      <AirflowBackground subtle />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06 } },
            }}
            className="flex min-w-0 flex-col gap-4 lg:col-span-6"
          >
            <motion.span
              variants={heroTextItem}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--brand-primary)]/20 bg-[var(--brand-primary-soft)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--brand-primary)]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]"
              />
              {eyebrow}
            </motion.span>

            <motion.h1
              variants={heroTextItem}
              className="fluid-hero font-extrabold text-[var(--text-primary)] text-balance"
            >
              {title}
            </motion.h1>

            <motion.p
              variants={heroTextItem}
              className="fluid-lead max-w-xl text-[var(--text-secondary)] text-pretty"
            >
              {subtitle}
            </motion.p>

            {actions && (
              <motion.div
                variants={heroTextItem}
                className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 [&>a]:w-full sm:[&>a]:w-auto"
              >
                {actions}
              </motion.div>
            )}

            {bottomSlot && (
              <motion.div variants={heroTextItem} className="pt-2">
                {bottomSlot}
              </motion.div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.08, ease: MOTION_EASE }}
            className="relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full rounded-[2rem] border border-[var(--brand-primary)]/20 bg-[var(--brand-primary-soft)]/50 sm:block"
            />
            <div className="glow-border-shell glow-border-shell-active [--card-radius:1.75rem]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(1.75rem-1px)] bg-[var(--bg-elevated)] shadow-[var(--shadow-elevated)]">
                <motion.div
                  style={{ y: mediaY }}
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={cn(
                      "object-cover transition-transform duration-700 hover:scale-[1.03]",
                      imagePosition === "top" ? "object-top" : "object-center"
                    )}
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07101f]/32 via-transparent to-transparent"
                />
              </div>
            </div>

            {badgeTitle && (
              <FloatingBadge
                offsetY={5}
                duration={5.8}
                className="mt-3 sm:absolute sm:bottom-5 sm:left-5 sm:mt-0 sm:max-w-[260px]"
              >
                <div className="glass-surface flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[var(--shadow-elevated)]">
                  {badgeIcon && (
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary)] text-white shadow-sm">
                      {badgeIcon}
                    </span>
                  )}
                  <div className="min-w-0 leading-snug">
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      {badgeTitle}
                    </p>
                    {badgeSubtitle && (
                      <p className="text-xs text-[var(--text-secondary)]">
                        {badgeSubtitle}
                      </p>
                    )}
                  </div>
                </div>
              </FloatingBadge>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
