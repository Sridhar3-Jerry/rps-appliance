"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { MOTION_EASE } from "@/lib/motion";
import type { FaqItem } from "@/types";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "@/components/ui/AnimatedCard";

interface AccordionProps {
  items: FaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${item.id}-panel`;
        const triggerId = `${item.id}-trigger`;

        return (
          <SpotlightCard
            key={item.id}
            radius="1rem"
            active={isOpen}
            hoverLift={false}
            innerClassName="px-4 sm:px-6"
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 py-4 text-left text-[0.95rem] font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--brand-primary)] sm:gap-4 sm:py-5 sm:text-[1.05rem]"
              >
                <span className="text-pretty">{item.question}</span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE }}
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isOpen
                      ? "border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                  )}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-[var(--border-subtle)] pt-3.5 pb-5 pr-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:pr-8 sm:text-[0.96rem]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </SpotlightCard>
        );
      })}
    </div>
  );
}
