/**
 * Centralized Business Configuration for RPS Appliances.
 *
 * IMPORTANT: Replace all placeholder values below with verified business
 * contact details, address, domain, and service locations before launching
 * to production.
 */
export const BUSINESS_CONFIG = {
  name: "RPS Appliances",
  shortName: "RPS",
  legalName: "RPS Appliances",

  /** Canonical site URL used for SEO, Open Graph, sitemap.xml, and robots.txt */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://rpsappliances.example",

  /** Flag to surface a subtle placeholder notice when real details are not yet configured */
  usingPlaceholderContacts: true,

  contact: {
    /** Display phone number (PLACEHOLDER — replace with actual phone number) */
    phoneDisplay: "+91 00000 00000",
    /** E.164 href format for tel: links (PLACEHOLDER — replace with actual number) */
    phoneHref: "+910000000000",

    /** Display WhatsApp number (PLACEHOLDER — replace with actual WhatsApp number) */
    whatsappDisplay: "+91 00000 00000",
    /** Digits only with country code for https://wa.me/<number> (PLACEHOLDER) */
    whatsappNumber: "910000000000",

    /** Business email (PLACEHOLDER — replace with actual email address) */
    email: "service@rpsappliances.example",
  },

  address: {
    /** Full placeholder address — replace with verified street address */
    streetAddress: "[Street Address / Door No.]",
    locality: "[City / Locality]",
    region: "Tamil Nadu",
    postalCode: "[000000]",
    country: "IN",
    displayEn: "[Street Address / Locality, City, Tamil Nadu — Replace before launch]",
    displayTa: "[முகவரி / பகுதி, நகரம், தமிழ்நாடு — வெளியீட்டிற்கு முன் மாற்றவும்]",
  },

  serviceAreas: {
    en: [
      "[Primary Service City]",
      "[Nearby Area 1]",
      "[Nearby Area 2]",
      "[Nearby Area 3]",
    ],
    ta: [
      "[முதன்மை சேவை நகரம்]",
      "[அருகிலுள்ள பகுதி 1]",
      "[அருகிலுள்ள பகுதி 2]",
      "[அருகிலுள்ள பகுதி 3]",
    ],
  },

  hours: {
    /** Opening hours formatted for schema.org LocalBusiness */
    openingHoursSpecification: [
      {
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    en: [
      { day: "Monday – Saturday", time: "[09:00 AM – 08:00 PM]" },
      { day: "Sunday", time: "[By Appointment / Confirm Hours]" },
    ],
    ta: [
      { day: "திங்கள் – சனி", time: "[காலை 09:00 – இரவு 08:00]" },
      { day: "ஞாயிறு", time: "[முன்பதிவின் பேரில் / நேரத்தை உறுதிசெய்யவும்]" },
    ],
  },

  /**
   * Major appliance brands commonly serviced.
   * Displayed strictly as independent repair coverage (no unauthorized partnership claims).
   */
  brandsServiced: [
    "LG",
    "Samsung",
    "Voltas",
    "Daikin",
    "Blue Star",
    "Hitachi",
    "Carrier",
    "O General",
    "Whirlpool",
    "IFB",
    "Bosch",
    "Panasonic",
    "Godrej",
    "Haier",
  ],

  /**
   * Optional verified Google Review URLs (never fabricate ratings or URLs).
   * Rating & review content itself is fetched server-side via Google Places API (New).
   */
  google: {
    reviewsUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL || "",
    writeReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_WRITE_REVIEW_URL || "",
  },

  /**
   * Optional analytics / marketing IDs.
   * Tracking scripts remain completely inactive when values are empty.
   */
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID || "",
    gtmContainerId: process.env.NEXT_PUBLIC_GTM_ID || "",
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
    googleAdsCallLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL || "",
    googleAdsWhatsappLabel:
      process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL || "",
    googleAdsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
    requireConsent: process.env.NEXT_PUBLIC_REQUIRE_ANALYTICS_CONSENT === "true",
  },
} as const;
