import type { ServiceArea } from "@/config/service-areas";

export type Locale = "en" | "ta";

export type Theme = "light" | "dark";

export type ApplianceKey = "ac" | "refrigerator" | "washing-machine";

export type ServiceVideoCategory = "ac-wash" | "ac-gas" | "washing-machine";

export type ServiceVideoOrientation = "landscape" | "portrait";

export type ServiceVideoId =
  | "ac-jet-wash-indoor"
  | "ac-before-cleaning"
  | "ac-after-cleaning"
  | "ac-indoor-opening"
  | "ac-reassembly"
  | "ac-outdoor-jet-wash"
  | "ac-gas-refill-gauge"
  | "ac-gas-pressure-check"
  | "washing-machine-drum-clean";

export interface ServiceVideoCopy {
  title: string;
  description: string;
  tag: string;
}

export type ServiceTypeKey =
  | "general-service"
  | "repair"
  | "installation"
  | "gas-refill"
  | "compressor-repair"
  | "cooling-issue"
  | "drainage-issue"
  | "maintenance"
  | "other";

export interface NavItem {
  key: "home" | "services" | "about" | "contact";
  href: "/" | "/services" | "/about" | "/contact";
}

export interface FeatureItem {
  icon: "wrench" | "clock" | "shield" | "badgeDollar" | "users" | "checkCircle";
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProblemOption {
  id: string;
  label: string;
  serviceType: ServiceTypeKey;
  whatsappSnippet: string;
}

export interface GoogleReview {
  id: string;
  authorName: string;
  authorPhotoUrl?: string;
  authorProfileUrl?: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime?: string;
}

export interface GoogleReviewsData {
  placeName: string;
  rating: number;
  totalReviewCount: number;
  googleMapsUrl?: string;
  writeReviewUrl?: string;
  reviews: GoogleReview[];
}

export interface Testimonial {
  id: string;
  name: Record<Locale, string>;
  location?: ServiceArea;
  appliance: ApplianceKey;
  rating: number;
  text: Record<Locale, string>;
  dateLabel: Record<Locale, string>;
}

export interface EnquiryFormValues {
  customerName: string;
  mobileNumber: string;
  appliance: ApplianceKey | "";
  serviceType: ServiceTypeKey | "";
  location: string;
  problemDescription: string;
}

export interface EnquiryFormErrors {
  customerName?: string;
  mobileNumber?: string;
  appliance?: string;
  serviceType?: string;
  location?: string;
  problemDescription?: string;
}

export interface TranslationDictionary {
  meta: {
    siteName: string;
    siteTagline: string;
    home: { title: string; description: string };
    services: { title: string; description: string };
    about: { title: string; description: string };
    contact: { title: string; description: string };
  };
  common: {
    brandName: string;
    brandTagline: string;
    bookService: string;
    getQuote: string;
    scheduleVisit: string;
    callNow: string;
    whatsappUs: string;
    chatOnWhatsapp: string;
    viewAllServices: string;
    learnMore: string;
    enquireNow: string;
    skipToContent: string;
    switchToLight: string;
    switchToDark: string;
    toggleMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
  };
  appliances: Record<ApplianceKey, string>;
  appliancesShort: Record<ApplianceKey, string>;
  serviceTypes: Record<ServiceTypeKey, string>;
  home: {
    hero: {
      eyebrow: string;
      title: string;
      titleHighlight: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      whatsappCta: string;
      microcopy: string;
      highlights: string[];
      imageAlt: string;
      badgeTitle: string;
      badgeSubtitle: string;
      floatingChips: {
        ac: string;
        fridge: string;
        washer: string;
      };
    };
    services: {
      eyebrow: string;
      title: string;
      subtitle: string;
      commonLabel: string;
      whatsappCta: string;
      items: Array<{
        key: ApplianceKey;
        title: string;
        tag: string;
        description: string;
        bullets: string[];
        commonIssues: string[];
        image: string;
        imageAlt: string;
        cta: string;
      }>;
    };
    problemSelector: {
      eyebrow: string;
      title: string;
      subtitle: string;
      step1Label: string;
      step2Label: string;
      step3Label: string;
      selectedSummaryLabel: string;
      messagePreviewLabel: string;
      whatsappCta: string;
      callCta: string;
      bookCta: string;
      changeLabel: string;
      applianceDescriptions: Record<ApplianceKey, string>;
      problems: Record<ApplianceKey, ProblemOption[]>;
    };
    whyChoose: {
      eyebrow: string;
      title: string;
      subtitle: string;
      featuredLabel: string;
      coverageTitle: string;
      coverageSubtitle: string;
      items: FeatureItem[];
    };
    process: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: ProcessStep[];
    };
    brands: {
      eyebrow: string;
      title: string;
      subtitle: string;
      disclaimer: string;
    };
    reviews: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ratingLabel: string;
      reviewsCountLabel: string;
      viewAllCta: string;
      leaveReviewCta: string;
      readMore: string;
      readLess: string;
      prevReviewAria: string;
      nextReviewAria: string;
      goToReviewAria: string;
      verifiedViaGoogle: string;
      heroRatingSummary: string;
      googleRatingTitle: string;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      averageLabel: string;
      outOfLabel: string;
      reviewsCountLabel: string;
      showingStoriesLabel: string;
      viewAllCta: string;
      readMore: string;
      readLess: string;
      starRowAria: string;
      prevAria: string;
      nextAria: string;
      goToAria: string;
      pauseAria: string;
      playAria: string;
      autoScrollLabel: string;
      pausedLabel: string;
      swipeHint: string;
      feedbackPrompt: string;
      feedbackCta: string;
      whatsappFeedbackMessage: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      helpCardTitle: string;
      helpCardSubtitle: string;
      items: FaqItem[];
    };
  };
  servicesPage: {
    faqs: Record<ApplianceKey, FaqItem[]>;
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      whatsappCta: string;
      imageAlt: string;
      badgeTitle: string;
      badgeSubtitle: string;
    };
    quickNavLabel: string;
    whatsappServiceCta: string;
    sections: Array<{
      id: ApplianceKey;
      eyebrow: string;
      title: string;
      description: string;
      image: string;
      imageAlt: string;
      secondaryImage?: string;
      secondaryImageAlt?: string;
      commonIssuesTitle: string;
      commonIssues: string[];
      offerings: Array<{
        title: string;
        description: string;
        serviceType: ServiceTypeKey;
        cta: string;
      }>;
    }>;
  };
  aboutPage: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      imageAlt: string;
      badgeTitle: string;
      badgeSubtitle: string;
    };
    intro: {
      eyebrow: string;
      title: string;
      paragraphs: string[];
      imageAlt: string;
      focusTitle: string;
      focusItems: string[];
    };
    missionVision: {
      eyebrow: string;
      title: string;
      missionTitle: string;
      missionText: string;
      visionTitle: string;
      visionText: string;
    };
    commitment: {
      eyebrow: string;
      title: string;
      subtitle: string;
      imageAlt: string;
      pillars: Array<{
        title: string;
        description: string;
      }>;
    };
    coverage: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
  };
  contactPage: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      imageAlt: string;
      badgeTitle: string;
      badgeSubtitle: string;
    };
    form: {
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      mobileLabel: string;
      mobilePlaceholder: string;
      applianceLabel: string;
      appliancePlaceholder: string;
      serviceTypeLabel: string;
      serviceTypePlaceholder: string;
      locationLabel: string;
      locationPlaceholder: string;
      descriptionLabel: string;
      descriptionPlaceholder: string;
      submitButton: string;
      resetButton: string;
      whatsappHelper: string;
      successTitle: string;
      successBody: string;
      openAgainButton: string;
      validation: {
        nameRequired: string;
        nameMin: string;
        mobileRequired: string;
        mobileInvalid: string;
        applianceRequired: string;
        serviceTypeRequired: string;
        locationRequired: string;
        descriptionRequired: string;
        descriptionMin: string;
      };
    };
    info: {
      title: string;
      subtitle: string;
      phoneLabel: string;
      whatsappLabel: string;
      emailLabel: string;
      addressLabel: string;
      hoursLabel: string;
      areasLabel: string;
      callCta: string;
      whatsappCta: string;
      hoursList: Array<{ day: string; time: string }>;
      serviceAreasNote: string;
    };
  };
  cta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    microcopy: string;
    primaryButton: string;
    secondaryButton: string;
    whatsappButton: string;
  };
  floating: {
    whatsappAria: string;
    whatsappTooltip: string;
    responsePromise: string;
    servicePromises: string;
    callAria: string;
    callTooltip: string;
    mobileCallLabel: string;
    mobileWhatsappLabel: string;
    whatsappDefaultMessage: string;
    whatsappApplianceMessage: Record<ApplianceKey, string>;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    servicesTitle: string;
    coverage: string;
    arrival: string;
    contactTitle: string;
    acService: string;
    fridgeService: string;
    washerService: string;
    copyright: string;
    disclaimer: string;
  };
  videos: {
    eyebrow: string;
    title: string;
    subtitle: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutSubtitle: string;
    serviceSectionTitle: string;
    serviceSectionSubtitle: string;
    realWorkBadge: string;
    landscapeHeading: string;
    portraitHeading: string;
    watchLabel: string;
    playAria: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
    bookSimilarCta: string;
    whatsappCta: string;
    categories: {
      all: string;
      "ac-wash": string;
      "ac-gas": string;
      "washing-machine": string;
    };
    items: Record<ServiceVideoId, ServiceVideoCopy>;
  };
}
