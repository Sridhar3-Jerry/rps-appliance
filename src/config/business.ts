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
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  /** Flag to surface a subtle placeholder notice when real details are not yet configured */
  usingPlaceholderContacts: true,

  contact: {
    phoneDisplay: "+91 72004 58846",
    /** E.164 href format for tel: links */
    phoneHref: "+917200458846",

    whatsappDisplay: "+91 72004 58846",
    /** Digits only with country code for https://wa.me/<number> */
    whatsappNumber: "917200458846",

    /** Business email (PLACEHOLDER — replace with actual email address) */
    email: "service@rpsappliances.example",
  },

  address: {
    streetAddress: "45/34, New Trichy Branch Road 1",
    locality: "Linemedu, Salem",
    region: "Tamil Nadu",
    postalCode: "636006",
    country: "IN",
    displayEn: "45/34, New Trichy Branch Road 1, Linemedu, Salem, Tamil Nadu 636006, India",
    displayTa: "45/34, புது திருச்சி கிளை ரோடு 1, லைன்மேடு, சேலம், தமிழ்நாடு 636006, இந்தியா",
  },

  serviceAreas: {
    en: [
      "Salem",
      "Namakkal",
      "Erode",
      "Dharmapuri",
      "Krishnagiri",
      "Kallakurichi",
      "Karur",
      "Tiruppur",
    ],
    ta: [
      "சேலம்",
      "நாமக்கல்",
      "ஈரோடு",
      "தர்மபுரி",
      "கிருஷ்ணகிரி",
      "கள்ளக்குறிச்சி",
      "கரூர்",
      "திருப்பூர்",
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
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    en: [
      { day: "24×7 Service Available", time: "Monday – Sunday" },
    ],
    ta: [
      { day: "24×7 சேவை கிடைக்கும்", time: "திங்கள் – ஞாயிறு" },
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
