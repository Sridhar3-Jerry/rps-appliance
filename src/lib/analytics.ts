/**
 * Privacy-safe analytics & conversion tracking helper for GA4, GTM,
 * Google Ads conversions, Meta Pixel, and UTM attribution.
 *
 * Guarantees:
 * - No-ops gracefully when tracking IDs are unset.
 * - Respects optional consent gate (NEXT_PUBLIC_REQUIRE_ANALYTICS_CONSENT).
 * - Never sends customer names, phone numbers, emails, addresses, or
 *   free-text problem descriptions.
 */

import { BUSINESS_CONFIG } from "@/config/business";
import { getStoredUtmParams } from "@/lib/utm";
import type { ApplianceKey, Locale, ServiceTypeKey } from "@/types";

type Primitive = string | number | boolean | undefined;
type EventPayload = Record<string, Primitive>;

/** Strict allowlist of non-PII event keys allowed to leave the browser */
const ALLOWED_PAYLOAD_KEYS = new Set([
  "location",
  "appliance",
  "service_type",
  "problem_id",
  "language",
  "action",
  "source",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
]);

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
    fbq?: (...args: unknown[]) => void;
    __rpsAnalyticsConsent?: boolean;
  }
}

export const CONSENT_STORAGE_KEY = "rps-analytics-consent";

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  if (!BUSINESS_CONFIG.analytics.requireConsent) return true;

  if (window.__rpsAnalyticsConsent === true) return true;
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "granted";
  } catch {
    return false;
  }
}

function sanitizePayload(payload: EventPayload): EventPayload {
  const clean: EventPayload = {};
  const utm = getStoredUtmParams();

  for (const [key, value] of Object.entries({ ...utm, ...payload })) {
    if (ALLOWED_PAYLOAD_KEYS.has(key) && value !== undefined && value !== "") {
      clean[key] = value;
    }
  }

  return clean;
}

function fireGoogleAdsConversion(label: string) {
  const adsId = BUSINESS_CONFIG.analytics.googleAdsId;
  if (!adsId || !label || typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", {
    send_to: `${adsId}/${label}`,
  });
}

export function trackEvent(eventName: string, payload: EventPayload = {}): void {
  if (typeof window === "undefined") return;
  if (!hasAnalyticsConsent()) return;

  const safePayload = sanitizePayload(payload);

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, safePayload);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...safePayload });
  }

  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", eventName, safePayload);
  }
}

export function trackPhoneClick(
  location: string,
  appliance?: ApplianceKey
): void {
  trackEvent("phone_click", { location, appliance });
  if (hasAnalyticsConsent()) {
    fireGoogleAdsConversion(BUSINESS_CONFIG.analytics.googleAdsCallLabel);
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "Contact", { channel: "phone" });
    }
  }
}

export function trackWhatsAppClick(
  location: string,
  appliance?: ApplianceKey,
  serviceType?: ServiceTypeKey
): void {
  trackEvent("whatsapp_click", {
    location,
    appliance,
    service_type: serviceType,
  });
  if (hasAnalyticsConsent()) {
    fireGoogleAdsConversion(BUSINESS_CONFIG.analytics.googleAdsWhatsappLabel);
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "Contact", { channel: "whatsapp" });
    }
  }
}

export function trackServiceSelect(
  appliance: ApplianceKey,
  problemId?: string,
  language?: Locale
): void {
  trackEvent("service_select", {
    appliance,
    problem_id: problemId,
    language,
  });
}

export function trackBookingSubmit(
  appliance: ApplianceKey | "",
  serviceType: ServiceTypeKey | "",
  language: Locale
): void {
  trackEvent("booking_submit", {
    appliance: appliance || undefined,
    service_type: serviceType || undefined,
    language,
  });
  if (hasAnalyticsConsent()) {
    fireGoogleAdsConversion(BUSINESS_CONFIG.analytics.googleAdsLeadLabel);
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "Lead", {
        content_category: appliance || "appliance_service",
      });
    }
  }
}

export function trackGoogleReviewClick(action: "view" | "leave"): void {
  trackEvent("google_review_click", { action });
}
