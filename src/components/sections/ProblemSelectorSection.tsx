"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Fan,
  Phone,
  ThermometerSnowflake,
  Waves,
} from "lucide-react";
import { useEffect, useState } from "react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  trackPhoneClick,
  trackServiceSelect,
  trackWhatsAppClick,
} from "@/lib/analytics";
import { MOTION_EASE, MOTION_SPRING, MOTION_VIEWPORT } from "@/lib/motion";
import { cn, toTelHref } from "@/lib/utils";
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useContactContext } from "@/providers/ContactContextProvider";
import { useLanguage } from "@/providers/LanguageProvider";
import type { ApplianceKey } from "@/types";
import { SpotlightCard } from "@/components/ui/AnimatedCard";
import {
  AnimatedIcon,
  type AnimatedIconVariant,
} from "@/components/ui/AnimatedIcon";
import { ButtonLink, ShineButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const APPLIANCES: Array<{
  key: ApplianceKey;
  icon: typeof Fan;
  anim: AnimatedIconVariant;
}> = [
  { key: "ac", icon: Fan, anim: "fan" },
  { key: "refrigerator", icon: ThermometerSnowflake, anim: "snowflake" },
  { key: "washing-machine", icon: Waves, anim: "cooling" },
];

export function ProblemSelectorSection() {
  const { locale, t } = useLanguage();
  const { setActiveAppliance, setCustomWhatsappMessage } = useContactContext();
  const [selectedAppliance, setSelectedAppliance] = useState<ApplianceKey>("ac");
  const [selectedProblemId, setSelectedProblemId] = useState<string>(
    t.home.problemSelector.problems.ac[0].id
  );
  const [hasInteracted, setHasInteracted] = useState(false);

  const problemsForAppliance = t.home.problemSelector.problems[selectedAppliance];
  const activeProblem =
    problemsForAppliance.find((p) => p.id === selectedProblemId) ??
    problemsForAppliance[0];

  const generatedMessage = buildServiceWhatsAppMessage(
    t.appliances[selectedAppliance],
    activeProblem.whatsappSnippet,
    locale
  );
  const whatsappUrl = buildWhatsAppUrl(generatedMessage);
  const telHref = toTelHref(BUSINESS_CONFIG.contact.phoneHref);

  useEffect(() => {
    if (!hasInteracted) return;
    setActiveAppliance(selectedAppliance);
    setCustomWhatsappMessage(generatedMessage);
    return () => {
      setCustomWhatsappMessage(null);
    };
  }, [
    hasInteracted,
    selectedAppliance,
    generatedMessage,
    setActiveAppliance,
    setCustomWhatsappMessage,
  ]);

  function handleSelectAppliance(key: ApplianceKey) {
    setHasInteracted(true);
    setSelectedAppliance(key);
    const firstProblem = t.home.problemSelector.problems[key][0];
    setSelectedProblemId(firstProblem.id);
    trackServiceSelect(key, firstProblem.id, locale);
  }

  function handleSelectProblem(problemId: string) {
    setHasInteracted(true);
    setSelectedProblemId(problemId);
    trackServiceSelect(selectedAppliance, problemId, locale);
  }

  const ps = t.home.problemSelector;

  return (
    <section
      id="issue-selector"
      className="section-py relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-page)] scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,var(--brand-primary-soft),transparent)] opacity-60"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow={ps.eyebrow}
          title={ps.title}
          subtitle={ps.subtitle}
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
          className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7"
        >
          {/* Left: Step 1 & Step 2 inside SpotlightCard */}
          <SpotlightCard
            radius="1.75rem"
            hoverLift={false}
            className="min-w-0 lg:col-span-7"
            innerClassName="flex flex-col gap-5 bg-[var(--bg-subtle)]/80 p-4 sm:gap-6 sm:p-7"
          >
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-primary)] text-xs font-bold text-white">
                  1
                </span>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {ps.step1Label}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {APPLIANCES.map(({ key, icon: Icon, anim }) => {
                  const isActive = selectedAppliance === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectAppliance(key)}
                      aria-pressed={isActive}
                      className={cn(
                        "relative flex min-h-14 cursor-pointer flex-row items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-200 sm:min-h-0 sm:flex-col sm:items-start sm:gap-2 sm:p-4 sm:hover:-translate-y-0.5",
                        isActive
                          ? "border-[var(--brand-primary)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-card)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-card)]/65 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-card)]"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="selector-appliance-ring"
                          transition={MOTION_SPRING}
                          className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-[var(--brand-primary)]/35"
                        />
                      )}
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors sm:h-9 sm:w-9",
                          isActive
                            ? "bg-[var(--brand-primary)] text-white"
                            : "bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]"
                        )}
                      >
                        <AnimatedIcon variant={anim}>
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </AnimatedIcon>
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-[var(--text-primary)]">
                          {t.appliancesShort[key]}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug text-[var(--text-muted)]">
                          {ps.applianceDescriptions[key]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-5">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-primary)] text-xs font-bold text-white">
                  2
                </span>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {ps.step2Label}
                </h3>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedAppliance}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE }}
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                >
                  {problemsForAppliance.map((problem) => {
                    const isSelected = activeProblem.id === problem.id;
                    return (
                      <button
                        key={problem.id}
                        type="button"
                        onClick={() => handleSelectProblem(problem.id)}
                        aria-pressed={isSelected}
                        className={cn(
                          "flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-all duration-200",
                          isSelected
                            ? "border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] shadow-xs"
                            : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--brand-primary)]/45"
                        )}
                      >
                        <CheckCircle2
                          className={cn(
                            "h-4 w-4 shrink-0 transition-colors",
                            isSelected
                              ? "text-[var(--brand-primary)]"
                              : "text-[var(--border-strong)]"
                          )}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{problem.label}</span>
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>

          {/* Right: Step 3 Live Action Panel with illuminated dark border */}
          <SpotlightCard
            radius="1.75rem"
            darkSurface
            active
            hoverLift={false}
            className="min-w-0 lg:col-span-5"
            innerClassName="flex flex-col justify-between p-5 text-white sm:p-7"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[0.68rem] font-extrabold text-[#082356]">
                  3
                </span>
                {ps.step3Label}
              </span>

              <div className="mt-5">
                <p className="text-xs font-semibold tracking-wide text-blue-200 uppercase">
                  {ps.selectedSummaryLabel}
                </p>
                <p className="mt-1.5 text-xl font-extrabold leading-snug text-white">
                  {t.appliances[selectedAppliance]}
                </p>
                <p className="mt-1 text-sm font-medium text-sky-200">
                  {activeProblem.label}
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-white/15 bg-white/8 p-4">
                <p className="text-[0.7rem] font-semibold tracking-wide text-blue-200 uppercase">
                  {ps.messagePreviewLabel}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/95">
                  &ldquo;{generatedMessage}&rdquo;
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <ShineButtonLink
                href={whatsappUrl}
                external
                variant="whatsapp"
                size="lg"
                onClick={() =>
                  trackWhatsAppClick(
                    "problem_selector",
                    selectedAppliance,
                    activeProblem.serviceType
                  )
                }
                className="w-full"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>{ps.whatsappCta}</span>
              </ShineButtonLink>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <ButtonLink
                  href={telHref}
                  variant="white"
                  size="md"
                  onClick={() =>
                    trackPhoneClick("problem_selector", selectedAppliance)
                  }
                  className="w-full"
                >
                  <AnimatedIcon variant="ring">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </AnimatedIcon>
                  <span>{ps.callCta}</span>
                </ButtonLink>
                <ButtonLink
                  href={`/contact?appliance=${selectedAppliance}&serviceType=${activeProblem.serviceType}&issue=${activeProblem.id}`}
                  variant="outline"
                  size="md"
                  className="w-full border-white/30 text-white hover:border-white/60 hover:bg-white/10"
                >
                  <span>{ps.bookCta}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </Container>
    </section>
  );
}
