"use client";

import { serviceAreas } from "@/config/service-areas";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { trackBookingSubmit } from "@/lib/analytics";
import { cn, isValidMobileNumber } from "@/lib/utils";
import {
  buildEnquiryWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import type {
  ApplianceKey,
  EnquiryFormErrors,
  EnquiryFormValues,
  ServiceTypeKey,
} from "@/types";
import { SpotlightCard } from "@/components/ui/AnimatedCard";
import { ShineButton, buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const APPLIANCE_KEYS: ApplianceKey[] = [
  "ac",
  "refrigerator",
  "washing-machine",
];

const SERVICE_TYPE_KEYS: ServiceTypeKey[] = [
  "general-service",
  "repair",
  "installation",
  "gas-refill",
  "compressor-repair",
  "cooling-issue",
  "drainage-issue",
  "maintenance",
  "other",
];

const INITIAL_VALUES: EnquiryFormValues = {
  customerName: "",
  mobileNumber: "",
  appliance: "",
  serviceType: "",
  location: "",
  problemDescription: "",
};

const INPUT_BASE =
  "w-full min-h-12 scroll-mt-24 rounded-xl border bg-[var(--bg-page)] px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/20";

export function EnquiryForm() {
  const { locale, t } = useLanguage();
  const searchParams = useSearchParams();
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    const applianceParam = searchParams.get("appliance");
    const serviceParam = searchParams.get("serviceType");
    const issueParam = searchParams.get("issue");

    const validAppliance = APPLIANCE_KEYS.includes(
      applianceParam as ApplianceKey
    )
      ? (applianceParam as ApplianceKey)
      : undefined;
    const validService = SERVICE_TYPE_KEYS.includes(
      serviceParam as ServiceTypeKey
    )
      ? (serviceParam as ServiceTypeKey)
      : undefined;

    // Safely resolve known issue IDs from locale dictionary (never inject arbitrary URL text)
    let matchedIssueText: string | undefined;
    if (validAppliance && issueParam) {
      const found = t.home.problemSelector.problems[validAppliance].find(
        (p) => p.id === issueParam
      );
      if (found) matchedIssueText = found.whatsappSnippet;
    }

    if (validAppliance || validService || matchedIssueText) {
      setValues((prev) => ({
        ...prev,
        appliance: validAppliance ?? prev.appliance,
        serviceType: validService ?? prev.serviceType,
        problemDescription:
          !prev.problemDescription && matchedIssueText
            ? matchedIssueText
            : prev.problemDescription,
      }));
    }
  }, [searchParams, t.home.problemSelector.problems]);

  function validate(current: EnquiryFormValues): EnquiryFormErrors {
    const nextErrors: EnquiryFormErrors = {};
    const v = t.contactPage.form.validation;

    if (!current.customerName.trim()) {
      nextErrors.customerName = v.nameRequired;
    } else if (current.customerName.trim().length < 2) {
      nextErrors.customerName = v.nameMin;
    }

    if (!current.mobileNumber.trim()) {
      nextErrors.mobileNumber = v.mobileRequired;
    } else if (!isValidMobileNumber(current.mobileNumber)) {
      nextErrors.mobileNumber = v.mobileInvalid;
    }

    if (!current.appliance) {
      nextErrors.appliance = v.applianceRequired;
    }

    if (!current.serviceType) {
      nextErrors.serviceType = v.serviceTypeRequired;
    }

    if (!current.location.trim()) {
      nextErrors.location = v.locationRequired;
    }

    if (!current.problemDescription.trim()) {
      nextErrors.problemDescription = v.descriptionRequired;
    } else if (current.problemDescription.trim().length < 10) {
      nextErrors.problemDescription = v.descriptionMin;
    }

    return nextErrors;
  }

  function updateField<K extends keyof EnquiryFormValues>(
    key: K,
    value: EnquiryFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
    if (lastWhatsAppUrl) {
      setLastWhatsAppUrl(null);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`enquiry-${firstKey}`);
      el?.focus();
      return;
    }

    const applianceLabel = values.appliance
      ? t.appliances[values.appliance]
      : "";
    const serviceLabel = values.serviceType
      ? t.serviceTypes[values.serviceType]
      : "";

    const message = buildEnquiryWhatsAppMessage(
      values,
      applianceLabel,
      serviceLabel,
      locale
    );
    const whatsappUrl = buildWhatsAppUrl(message);

    setLastWhatsAppUrl(whatsappUrl);
    // Track strictly non-PII category metadata
    trackBookingSubmit(values.appliance, values.serviceType, locale);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setLastWhatsAppUrl(null);
  }

  const f = t.contactPage.form;

  return (
    <SpotlightCard
      radius="1.75rem"
      hoverLift={false}
      innerClassName="p-5 shadow-[var(--shadow-card)] sm:p-8"
    >
      <h2 className="fluid-h3 font-extrabold text-[var(--text-primary)]">
        {f.title}
      </h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">{f.subtitle}</p>

      {lastWhatsAppUrl && (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-[var(--text-primary)]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-2">
              <p className="font-bold">{f.successTitle}</p>
              <p className="text-[var(--text-secondary)]">{f.successBody}</p>
              <a
                href={lastWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("whatsapp", "sm", "mt-1 w-fit")}
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{f.openAgainButton}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 flex flex-col gap-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-customerName"
              className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
            >
              {f.nameLabel}{" "}
              <span className="text-rose-600 dark:text-rose-400">*</span>
            </label>
            <input
              id="enquiry-customerName"
              name="customerName"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              required
              value={values.customerName}
              onChange={(e) => updateField("customerName", e.target.value)}
              placeholder={f.namePlaceholder}
              aria-invalid={Boolean(errors.customerName)}
              aria-describedby={
                errors.customerName ? "error-customerName" : undefined
              }
              className={cn(
                INPUT_BASE,
                errors.customerName
                  ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-[var(--border-strong)]"
              )}
            />
            {errors.customerName && (
              <p
                id="error-customerName"
                className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {errors.customerName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-mobileNumber"
              className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
            >
              {f.mobileLabel}{" "}
              <span className="text-rose-600 dark:text-rose-400">*</span>
            </label>
            <input
              id="enquiry-mobileNumber"
              name="mobileNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              required
              value={values.mobileNumber}
              onChange={(e) => updateField("mobileNumber", e.target.value)}
              placeholder={f.mobilePlaceholder}
              aria-invalid={Boolean(errors.mobileNumber)}
              aria-describedby={
                errors.mobileNumber ? "error-mobileNumber" : undefined
              }
              className={cn(
                INPUT_BASE,
                errors.mobileNumber
                  ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-[var(--border-strong)]"
              )}
            />
            {errors.mobileNumber && (
              <p
                id="error-mobileNumber"
                className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {errors.mobileNumber}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-appliance"
              className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
            >
              {f.applianceLabel}{" "}
              <span className="text-rose-600 dark:text-rose-400">*</span>
            </label>
            <select
              id="enquiry-appliance"
              name="appliance"
              required
              value={values.appliance}
              onChange={(e) =>
                updateField("appliance", e.target.value as ApplianceKey | "")
              }
              aria-invalid={Boolean(errors.appliance)}
              aria-describedby={
                errors.appliance ? "error-appliance" : undefined
              }
              className={cn(
                INPUT_BASE,
                errors.appliance
                  ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-[var(--border-strong)]"
              )}
            >
              <option value="">{f.appliancePlaceholder}</option>
              {APPLIANCE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t.appliances[key]}
                </option>
              ))}
            </select>
            {errors.appliance && (
              <p
                id="error-appliance"
                className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {errors.appliance}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-serviceType"
              className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
            >
              {f.serviceTypeLabel}{" "}
              <span className="text-rose-600 dark:text-rose-400">*</span>
            </label>
            <select
              id="enquiry-serviceType"
              name="serviceType"
              required
              value={values.serviceType}
              onChange={(e) =>
                updateField(
                  "serviceType",
                  e.target.value as ServiceTypeKey | ""
                )
              }
              aria-invalid={Boolean(errors.serviceType)}
              aria-describedby={
                errors.serviceType ? "error-serviceType" : undefined
              }
              className={cn(
                INPUT_BASE,
                errors.serviceType
                  ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-[var(--border-strong)]"
              )}
            >
              <option value="">{f.serviceTypePlaceholder}</option>
              {SERVICE_TYPE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t.serviceTypes[key]}
                </option>
              ))}
            </select>
            {errors.serviceType && (
              <p
                id="error-serviceType"
                className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {errors.serviceType}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-location"
            className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
          >
            {f.locationLabel}{" "}
            <span className="text-rose-600 dark:text-rose-400">*</span>
          </label>
          <input
            id="enquiry-location"
            name="location"
            list="service-areas"
            type="text"
            autoComplete="street-address"
            enterKeyHint="next"
            required
            value={values.location}
            onChange={(e) => updateField("location", e.target.value)}
            placeholder={f.locationPlaceholder}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "error-location" : undefined}
            className={cn(
              INPUT_BASE,
              errors.location
                ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20"
                : "border-[var(--border-strong)]"
            )}
          />
          <datalist id="service-areas">
            {serviceAreas[locale].map((area) => <option key={area} value={area} />)}
          </datalist>
          {errors.location && (
            <p
              id="error-location"
              className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
            >
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-problemDescription"
            className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
          >
            {f.descriptionLabel}{" "}
            <span className="text-rose-600 dark:text-rose-400">*</span>
          </label>
          <textarea
            id="enquiry-problemDescription"
            name="problemDescription"
            rows={4}
            enterKeyHint="done"
            required
            value={values.problemDescription}
            onChange={(e) => updateField("problemDescription", e.target.value)}
            placeholder={f.descriptionPlaceholder}
            aria-invalid={Boolean(errors.problemDescription)}
            aria-describedby={
              errors.problemDescription
                ? "error-problemDescription"
                : undefined
            }
            className={cn(
              INPUT_BASE,
              "min-h-[116px] resize-y",
              errors.problemDescription
                ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20"
                : "border-[var(--border-strong)]"
            )}
          />
          {errors.problemDescription && (
            <p
              id="error-problemDescription"
              className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
            >
              {errors.problemDescription}
            </p>
          )}
        </div>

        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
          {f.whatsappHelper}
        </p>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <ShineButton
            type="submit"
            variant="whatsapp"
            size="lg"
            className="flex-1"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>{f.submitButton}</span>
          </ShineButton>
          <button
            type="button"
            onClick={handleReset}
            className={buttonClasses("outline", "lg", "sm:w-auto")}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{f.resetButton}</span>
          </button>
        </div>
      </form>
    </SpotlightCard>
  );
}
