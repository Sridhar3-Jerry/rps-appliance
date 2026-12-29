export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Validates an Indian 10-digit mobile number with optional +91 / 0 prefix.
 */
export function isValidMobileNumber(value: string): boolean {
  const digits = value.replace(/[\s\-()]/g, "");
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(digits);
}

/**
 * Sanitizes phone number strings for tel: links.
 */
export function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
