/**
 * Lightweight, privacy-safe UTM parameter capture and session persistence.
 * Stores strictly campaign attribution tokens — never personal data.
 */

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
}

const STORAGE_KEY = "rps-utm";
const ALLOWED_KEYS: Array<keyof UtmParams> = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
];

function sanitizeToken(value: string): string {
  return value.trim().slice(0, 100);
}

export function captureUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};

  const search = new URLSearchParams(window.location.search);
  const incoming: UtmParams = {};

  for (const key of ALLOWED_KEYS) {
    const raw = search.get(key);
    if (raw) {
      incoming[key] = sanitizeToken(raw);
    }
  }

  try {
    if (Object.keys(incoming).length > 0) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(incoming));
      return incoming;
    }

    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return {};

    const parsed = JSON.parse(stored) as Record<string, unknown>;
    const restored: UtmParams = {};
    for (const key of ALLOWED_KEYS) {
      if (typeof parsed[key] === "string") {
        restored[key] = sanitizeToken(parsed[key] as string);
      }
    }
    return restored;
  } catch {
    return incoming;
  }
}

export function getStoredUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return {};
    const parsed = JSON.parse(stored) as Record<string, unknown>;
    const safe: UtmParams = {};
    for (const key of ALLOWED_KEYS) {
      if (typeof parsed[key] === "string") {
        safe[key] = sanitizeToken(parsed[key] as string);
      }
    }
    return safe;
  } catch {
    return {};
  }
}
