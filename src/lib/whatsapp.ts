import { BUSINESS_CONFIG } from "@/config/business";
import type { EnquiryFormValues, Locale } from "@/types";

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = BUSINESS_CONFIG.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppMessage(
  applianceLabel: string,
  issueOrService: string | undefined,
  locale: Locale
): string {
  if (locale === "ta") {
    if (issueOrService) {
      return `வணக்கம் ${BUSINESS_CONFIG.name}, எனது ${applianceLabel} தொடர்பாக "${issueOrService}" பிரச்சனைக்கு சேவை / பழுதுபார்ப்பு குறித்து விசாரிக்க விரும்புகிறேன்.`;
    }
    return `வணக்கம் ${BUSINESS_CONFIG.name}, எனது ${applianceLabel} சேவை மற்றும் பழுதுபார்ப்பு குறித்து விசாரிக்க விரும்புகிறேன்.`;
  }

  if (issueOrService) {
    return `Hello ${BUSINESS_CONFIG.name}, I need service/repair for my ${applianceLabel}. Issue / Service: ${issueOrService}. Please let me know technician availability.`;
  }
  return `Hello ${BUSINESS_CONFIG.name}, I would like to enquire about ${applianceLabel} service and repair.`;
}

export function buildEnquiryWhatsAppMessage(
  values: EnquiryFormValues,
  applianceLabel: string,
  serviceTypeLabel: string,
  locale: Locale
): string {
  if (locale === "ta") {
    return [
      `வணக்கம் ${BUSINESS_CONFIG.name},`,
      `நான் வீட்டு உபயோகப் பொருள் சேவை குறித்து விசாரிக்க விரும்புகிறேன்.`,
      ``,
      `பெயர்: ${values.customerName.trim()}`,
      `கைபேசி எண்: ${values.mobileNumber.trim()}`,
      `உபகரணம்: ${applianceLabel}`,
      `சேவை வகை: ${serviceTypeLabel}`,
      `இடம்: ${values.location.trim()}`,
      `பிரச்சனை விவரம்: ${values.problemDescription.trim()}`,
    ].join("\n");
  }

  return [
    `Hello ${BUSINESS_CONFIG.name},`,
    `I would like to book a home appliance service enquiry.`,
    ``,
    `Name: ${values.customerName.trim()}`,
    `Mobile: ${values.mobileNumber.trim()}`,
    `Appliance: ${applianceLabel}`,
    `Service Type: ${serviceTypeLabel}`,
    `Location: ${values.location.trim()}`,
    `Issue Description: ${values.problemDescription.trim()}`,
  ].join("\n");
}
