import type { TranslationDictionary } from "@/types";

export const en: TranslationDictionary = {
  meta: {
    siteName: "AC Service Salem",
    siteTagline: "AC, Refrigerator & Washing Machine Service in Salem",
    home: {
      title: "AC Service & Repair in Salem | 24×7 Doorstep AC Service Salem",
      description:
        "Book certified doorstep AC service across Salem, Tamil Nadu. We offer deep jet wash, gas refill, installation, refrigerator and washing machine repair. Call or WhatsApp +91 72004 58846 for a 5-minute response and arrival within 1 hour.",
    },
    services: {
      title: "Appliance Repair & Installation | AC Service Salem",
      description:
        "Compare AC cleaning, installation and repair options in Salem. Book a doorstep visit for your air conditioner, refrigerator or washing machine.",
    },
    about: {
      title: "About AC Service Salem | Our Appliance Repair Team",
      description:
        "Meet the AC Service Salem team in Linemedu, Tamil Nadu. Learn how technicians diagnose faults and explain repair options before starting work.",
    },
    contact: {
      title: "Contact AC Service Salem | Book a Doorstep Visit",
      description:
        "Call or WhatsApp +91 72004 58846 for AC, fridge or washing machine service in Salem. Find our Linemedu address or request a doorstep visit.",
    },
  },
  common: {
    brandName: "AC Service Salem",
    brandTagline: "AC • Refrigerator • Washing Machine",
    bookService: "Book a Service",
    getQuote: "Get a Service Quote",
    scheduleVisit: "Schedule a Technician Visit",
    callNow: "Call Now",
    whatsappUs: "WhatsApp Us",
    chatOnWhatsapp: "Chat on WhatsApp",
    viewAllServices: "View All Services",
    learnMore: "Explore Service",
    enquireNow: "Enquire Now",
    skipToContent: "Skip to main content",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
    toggleMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    languageLabel: "Switch language",
  },
  nav: {
    home: "Home",
    services: "Services",
    about: "About Us",
    contact: "Contact Us",
  },
  appliances: {
    ac: "Air Conditioner (AC)",
    refrigerator: "Refrigerator",
    "washing-machine": "Washing Machine",
  },
  appliancesShort: {
    ac: "AC",
    refrigerator: "Refrigerator",
    "washing-machine": "Washing Machine",
  },
  serviceTypes: {
    "general-service": "General Service & Cleaning",
    repair: "Repair & Troubleshooting",
    installation: "Installation / Uninstallation",
    "gas-refill": "Gas Refill & Leak Check",
    "compressor-repair": "Compressor Repair",
    "cooling-issue": "Cooling Issue Diagnosis",
    "drainage-issue": "Drainage & Pump Issue",
    maintenance: "Preventive Maintenance",
    other: "Other Service Enquiry",
  },
  home: {
    hero: {
      eyebrow: "Doorstep Appliance Service & Repair",
      title: "Your Appliances Deserve",
      titleHighlight: "Expert Care.",
      subtitle:
        "Professional AC, refrigerator and washing machine repair services at your doorstep.",
      primaryCta: "Call Now",
      secondaryCta: "Book a Service",
      whatsappCta: "WhatsApp Us",
      microcopy:
        "Need help with your appliance? Contact our service team directly in English or Tamil.",
      highlights: [
        "Focused service for AC, refrigerator & washing machine only",
        "Clear diagnosis & repair explanation before work starts",
        "Convenient doorstep visits scheduled on call or WhatsApp",
      ],
      imageAlt:
        "Technician checking the filter of a wall-mounted split AC",
      badgeTitle: "Doorstep Diagnostics",
      badgeSubtitle: "Clear check before any repair",
      floatingChips: {
        ac: "AC Cooling & Repair",
        fridge: "Fridge Diagnostics",
        washer: "Washer Drainage & Spin",
      },
    },
    services: {
      eyebrow: "Our Specialized Services",
      title: "AC, Refrigerator and Washing Machine Services",
      subtitle:
        "Instead of spreading thin across every gadget, we concentrate strictly on AC, refrigerator, and washing machine service and repair.",
      commonLabel: "Common problems we fix",
      whatsappCta: "Chat on WhatsApp",
      items: [
        {
          key: "ac",
          tag: "Split & Window AC",
          title: "Air Conditioner (AC)",
          description:
            "Complete doorstep support for split and window air conditioners — routine coil servicing, leak checks, gas refilling, fault repair, and clean installation.",
          bullets: [
            "Filter & deep coil cleaning service",
            "Cooling fault repair & gas refill check",
            "Safe installation, shifting & uninstallation",
          ],
          commonIssues: [
            "Low cooling",
            "Water dripping",
            "Gas leak",
            "Noisy fan",
            "Not turning on",
          ],
          image: "/images/service-ac.jpg",
          imageAlt:
            "Technician checking the filter of a wall-mounted split AC",
          cta: "Book AC Service",
        },
        {
          key: "refrigerator",
          tag: "Single, Double & Frost-Free",
          title: "Refrigerator",
          description:
            "Systematic troubleshooting for refrigerators experiencing weak cooling, excessive frosting, water pooling, gasket leaks, or compressor trouble.",
          bullets: [
            "Cooling & thermostat diagnosis",
            "Compressor, relay & sensor inspection",
            "Door gasket alignment & leak check",
          ],
          commonIssues: [
            "Not cooling",
            "Excess frost",
            "Water leak",
            "Compressor noise",
          ],
          image: "/images/service-refrigerator.jpg",
          imageAlt:
            "Technician checking an open refrigerator in a kitchen",
          cta: "Book Fridge Service",
        },
        {
          key: "washing-machine",
          tag: "Front-Load, Top-Load & Semi",
          title: "Washing Machine",
          description:
            "Practical repair and servicing for front-load, top-load, and semi-automatic washers dealing with drainage blockages, spin trouble, or leaks.",
          bullets: [
            "Drainage & drain pump cleaning",
            "Spin, drum & vibration repairs",
            "Inlet valve & general maintenance",
          ],
          commonIssues: [
            "Won't drain",
            "Not spinning",
            "Heavy vibration",
            "Door leak",
          ],
          image: "/images/service-washing-machine.jpg",
          imageAlt:
            "Technician inspecting the drain filter on a front-loading washing machine",
          cta: "Book Washer Service",
        },
      ],
    },
    problemSelector: {
      eyebrow: "Quick Issue Selector",
      title: "What's wrong with your appliance?",
      subtitle:
        "Tell us your appliance problem in two taps to start a prefilled WhatsApp enquiry or speak with our service team right away.",
      step1Label: "Select your appliance",
      step2Label: "Select the problem",
      step3Label: "Reach our service team",
      selectedSummaryLabel: "Ready to enquire",
      messagePreviewLabel: "Prefilled WhatsApp message",
      whatsappCta: "Chat on WhatsApp",
      callCta: "Call Now",
      bookCta: "Schedule a Technician Visit",
      changeLabel: "Switch appliance",
      applianceDescriptions: {
        ac: "Split & window cooling issues, leaks, servicing & installation",
        refrigerator: "Cooling loss, frosting, water pooling & compressor faults",
        "washing-machine": "Drainage, spin faults, drum noise & leaks",
      },
      problems: {
        ac: [
          {
            id: "ac-not-cooling",
            label: "Not cooling properly",
            serviceType: "cooling-issue",
            whatsappSnippet: "AC is not cooling properly",
          },
          {
            id: "ac-water-leak",
            label: "Water dripping indoors",
            serviceType: "repair",
            whatsappSnippet: "Water is dripping from the indoor AC unit",
          },
          {
            id: "ac-gas-check",
            label: "Suspected gas leak / refill",
            serviceType: "gas-refill",
            whatsappSnippet: "Need AC gas leak check and refill",
          },
          {
            id: "ac-general-service",
            label: "Routine cleaning / service",
            serviceType: "general-service",
            whatsappSnippet: "Need routine AC cleaning and general service",
          },
          {
            id: "ac-noise",
            label: "Unusual noise or vibration",
            serviceType: "repair",
            whatsappSnippet: "AC is making unusual noise or vibrating",
          },
          {
            id: "ac-install",
            label: "Installation or shifting",
            serviceType: "installation",
            whatsappSnippet: "Need AC installation or uninstallation/shifting",
          },
        ],
        refrigerator: [
          {
            id: "fridge-not-cooling",
            label: "Fridge not cooling",
            serviceType: "cooling-issue",
            whatsappSnippet: "Refrigerator is not cooling properly",
          },
          {
            id: "fridge-ice-buildup",
            label: "Excessive ice / frosting",
            serviceType: "cooling-issue",
            whatsappSnippet: "Excessive ice buildup inside the refrigerator",
          },
          {
            id: "fridge-compressor",
            label: "Compressor clicking / loud",
            serviceType: "compressor-repair",
            whatsappSnippet: "Refrigerator compressor is clicking or noisy",
          },
          {
            id: "fridge-water-leak",
            label: "Water leaking inside or out",
            serviceType: "repair",
            whatsappSnippet: "Water is leaking from the refrigerator",
          },
          {
            id: "fridge-gas-check",
            label: "Gas leak inspection",
            serviceType: "gas-refill",
            whatsappSnippet: "Need refrigerator gas leak check",
          },
          {
            id: "fridge-maintenance",
            label: "Door seal / general check",
            serviceType: "maintenance",
            whatsappSnippet: "Need refrigerator door seal check or maintenance",
          },
        ],
        "washing-machine": [
          {
            id: "washer-not-draining",
            label: "Water not draining",
            serviceType: "drainage-issue",
            whatsappSnippet: "Washing machine is not draining water",
          },
          {
            id: "washer-not-spinning",
            label: "Drum not spinning",
            serviceType: "repair",
            whatsappSnippet: "Washing machine drum is not spinning properly",
          },
          {
            id: "washer-vibration",
            label: "Heavy shaking or noise",
            serviceType: "repair",
            whatsappSnippet: "Washing machine is shaking or noisy during spin",
          },
          {
            id: "washer-leak",
            label: "Water leaking during wash",
            serviceType: "drainage-issue",
            whatsappSnippet: "Water is leaking from the washing machine",
          },
          {
            id: "washer-general",
            label: "Drum cleaning / service",
            serviceType: "general-service",
            whatsappSnippet: "Need washing machine general service and cleaning",
          },
          {
            id: "washer-install",
            label: "New setup / installation",
            serviceType: "installation",
            whatsappSnippet: "Need washing machine installation and setup",
          },
        ],
      },
    },
    whyChoose: {
      eyebrow: "Why Choose AC Service Salem",
      title: "Straightforward Service Built Around Your Home",
      subtitle:
        "Clear diagnosis, neat workmanship, and direct communication in English or Tamil.",
      featuredLabel: "Our Core Focus",
      coverageTitle: "Doorstep Service Coverage",
      coverageSubtitle:
        "Our technicians travel directly to your home for inspection, maintenance, and repair across our listed service areas.",
      items: [
        {
          icon: "wrench",
          title: "Focused Appliance Expertise",
          description:
            "We specialize strictly in air conditioners, refrigerators, and washing machines so inspections stay thorough and practical.",
        },
        {
          icon: "badgeDollar",
          title: "Clear Scope Before Repair",
          description:
            "Our technician explains the fault found, suggested work, and expected cost before replacing any part or starting repair.",
        },
        {
          icon: "clock",
          title: "Scheduled Doorstep Visits",
          description:
            "Coordinate a convenient appointment window on call or WhatsApp instead of waiting through vague, all-day guesses.",
        },
        {
          icon: "shield",
          title: "Careful Workmanship",
          description:
            "Clean work habits, proper post-repair testing, and simple maintenance tips to help avoid repeat breakdowns.",
        },
        {
          icon: "users",
          title: "Direct Customer Support",
          description:
            "Speak directly with our service team by phone or WhatsApp in English or Tamil for scheduling and updates.",
        },
        {
          icon: "checkCircle",
          title: "Service Across Major Brands",
          description:
            "Independent repair and maintenance support for widely used split, window, frost-free, front-load, and top-load models.",
        },
      ],
    },
    process: {
      eyebrow: "How It Works",
      title: "Four Simple Steps to Working Appliances",
      subtitle:
        "From your first message to post-repair testing, every step stays transparent and easy to follow.",
      steps: [
        {
          step: "01",
          title: "Contact Us",
          description:
            "Call our service team or start a quick chat on WhatsApp whenever your appliance needs attention.",
        },
        {
          step: "02",
          title: "Share Your Appliance Problem",
          description:
            "Tell us your appliance type, area, and symptoms so the technician arrives prepared to inspect it.",
        },
        {
          step: "03",
          title: "Schedule a Visit",
          description:
            "Pick a convenient doorstep visit window that fits your daily household routine.",
        },
        {
          step: "04",
          title: "Service and Repair",
          description:
            "We diagnose the fault, explain repair options clearly, complete approved work, and test operation with you.",
        },
      ],
    },
    brands: {
      eyebrow: "Supported Appliance Brands",
      title: "Independent Service Across Popular Household Brands",
      subtitle:
        "Maintenance, troubleshooting, and repair support across widely used home appliance makes.",
      disclaimer:
        "AC Service Salem provides independent repair and maintenance services. All brand names and trademarks belong to their respective owners and do not imply manufacturer affiliation.",
    },
    reviews: {
      eyebrow: "Verified Google Reviews",
      title: "What Our Customers Say",
      subtitle:
        "Genuine ratings and feedback fetched directly from our verified Google Business listing.",
      ratingLabel: "Google Rating",
      reviewsCountLabel: "Based on {count} Google reviews",
      viewAllCta: "View All Google Reviews",
      leaveReviewCta: "Write a Review",
      readMore: "Read more",
      readLess: "Read less",
      prevReviewAria: "Previous review",
      nextReviewAria: "Next review",
      goToReviewAria: "View review {index}",
      verifiedViaGoogle: "Google",
      heroRatingSummary: "{rating} • {count} Google reviews",
      googleRatingTitle: "Google Rating",
    },
    testimonials: {
      eyebrow: "Customer Testimonials",
      title: "What Homeowners Say About Our Service",
      subtitle:
        "Feedback from households in our service areas for AC, refrigerator, and washing machine service and repair.",
      averageLabel: "Average rating",
      outOfLabel: "out of 5",
      reviewsCountLabel: "Based on {count} happy customers",
      showingStoriesLabel: "{total} featured stories",
      viewAllCta: "Read Testimonials",
      readMore: "Read more",
      readLess: "Read less",
      starRowAria: "{stars} stars: {percentage} percent",
      prevAria: "Previous testimonials",
      nextAria: "Next testimonials",
      goToAria: "Go to testimonials page {index}",
      pauseAria: "Pause auto-scroll",
      playAria: "Resume auto-scroll",
      autoScrollLabel: "Auto-scroll on",
      pausedLabel: "Paused",
      swipeHint: "Swipe or drag to scroll",
      feedbackPrompt: "Booked a service with us recently?",
      feedbackCta: "Share Feedback on WhatsApp",
      whatsappFeedbackMessage:
        "Hello AC Service Salem, I would like to share feedback about my recent appliance service.",
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Common Questions Before Booking",
      subtitle:
        "Straightforward answers about booking, inspection, repairs, and supported appliances.",
      helpCardTitle: "Need help with your appliance?",
      helpCardSubtitle:
        "Have a question not listed here? Contact our service team directly on phone or WhatsApp.",
      items: [
        {
          id: "faq-ac-nearby",
          question: "How do I book AC repair near me in Salem?",
          answer:
            "Call or WhatsApp our team with your neighbourhood or PIN code, the type of AC and the problem you’ve noticed. We’ll confirm whether we cover your area and when a technician can visit.",
        },
        {
          id: "faq-booking",
          question: "How do I book a service visit with AC Service Salem?",
          answer:
            "Use the quick issue selector, submit the enquiry form on our Contact Us page to open a prefilled WhatsApp message, or tap Call Now to speak directly with our team.",
        },
        {
          id: "faq-appliances",
          question: "Which home appliances do you service and repair?",
          answer:
            "We specialize exclusively in air conditioners (split and window AC service, repair, installation, and gas refill), refrigerators, and washing machines (front-load, top-load, and semi-automatic).",
        },
        {
          id: "faq-estimate",
          question: "Will I know what work is needed before a repair starts?",
          answer:
            "Yes. After inspecting your appliance at your doorstep, our technician explains the fault found, recommended repair or part replacement, and expected cost before beginning work.",
        },
        {
          id: "faq-gas",
          question: "Do you check for leaks before refilling AC or fridge gas?",
          answer:
            "Yes. Refrigerant gas drops only when there is a leak or sealed-system fault. We inspect joints and coils first so leak issues are addressed properly instead of topping up temporarily.",
        },
        {
          id: "faq-brands",
          question: "Which brands do you service?",
          answer:
            "We offer independent service and repair across major household brands including LG, Samsung, Voltas, Daikin, Blue Star, Hitachi, Carrier, O General, Whirlpool, IFB, Bosch, Panasonic, Godrej, and Haier.",
        },
        {
          id: "faq-language",
          question: "Can I communicate with your team in Tamil or English?",
          answer:
            "Yes. Our website, enquiry form, and WhatsApp support work in both English and Tamil. You can switch languages anytime from the top bar.",
        },
      ],
    },
  },
  servicesPage: {
    faqs: {
      ac: [
        {
          id: "ac-cleaning",
          question: "Does weak cooling mean my AC needs a gas refill?",
          answer: "Not always. We check airflow, filters and coils first. If refrigerant is low, we look for leaks and explain the repair before refilling.",
        },
        {
          id: "ac-wash",
          question: "When should I book a deep jet wash?",
          answer: "If airflow stays weak after a filter clean, dirt may be trapped in the coils. We inspect the indoor and outdoor units and recommend the cleaning method for your split or window AC.",
        },
        {
          id: "ac-install",
          question: "Can you move my AC from Fairlands to Hasthampatti?",
          answer: "Yes. Send both addresses and the AC capacity on WhatsApp. We can plan removal, check the new mounting point and quote for installation, piping and drainage.",
        },
      ],
      refrigerator: [
        {
          id: "fridge-cooling",
          question: "Why is the freezer cold but the fridge warm?",
          answer: "In a frost-free fridge, ice buildup or a faulty fan can block cold air from reaching the lower compartment. We check the vents, fan and defrost system.",
        },
        {
          id: "fridge-door",
          question: "Can you repair a single-door fridge that keeps forming ice?",
          answer: "Yes. We check whether the door seal is letting in warm air and whether the thermostat is controlling the temperature correctly.",
        },
        {
          id: "fridge-visit",
          question: "Do you visit homes in Swarnapuri and Five Roads?",
          answer: "Yes. Share your address, model number and a photo of the problem. Tell us whether you have a single-door, double-door or frost-free refrigerator so we can prepare for the visit.",
        },
      ],
      "washing-machine": [
        {
          id: "washer-drain",
          question: "Why does my front-load washer stop before the spin cycle?",
          answer: "If water remains in the drum, the machine may pause before spinning. We check the drain filter, hose and pump. A photo of any error code helps us narrow down the fault.",
        },
        {
          id: "washer-spin",
          question: "Can you repair just the spin tub on a semi-automatic machine?",
          answer: "Yes. If the wash tub works, we can check the spin motor, timer and lid switch separately and explain which part needs attention.",
        },
        {
          id: "washer-visit",
          question: "Can I book a top-load washer visit in Ammapet or Suramangalam?",
          answer: "Yes. Send your location and model on WhatsApp. Mention whether the problem occurs while filling, washing, draining or spinning.",
        },
      ],
    },
    hero: {
      eyebrow: "Service & Repair Catalog",
      title: "Appliance Repair and Installation in Salem",
      subtitle:
        "Browse routine servicing, troubleshooting, and installation options below, or jump straight to WhatsApp with your appliance preselected.",
      primaryCta: "Book a Service",
      secondaryCta: "Call Now",
      whatsappCta: "Chat on WhatsApp",
      imageAlt:
        "Technician inspecting an open refrigerator beside a washing machine",
      badgeTitle: "Root-Cause Inspection",
      badgeSubtitle: "AC, Refrigerator & Washer",
    },
    quickNavLabel: "Jump to appliance category",
    whatsappServiceCta: "WhatsApp Enquiry",
    sections: [
      {
        id: "ac",
        eyebrow: "Air Conditioner Services",
        title: "AC Service in Salem for Split and Window Units",
        description:
          "Book split AC service in Salem for weak airflow, water leaks or routine cleaning. We also repair window units and install or relocate air conditioners.",
        image: "/images/service-ac.jpg",
        imageAlt:
          "Technician checking the filter of a wall-mounted split AC",
        secondaryImage: "/images/ac-installation.jpg",
        secondaryImageAlt:
          "HVAC technician installing an outdoor split AC condenser unit on exterior wall brackets",
        commonIssuesTitle: "Common AC problems we inspect",
        commonIssues: [
          "Insufficient cooling or warm airflow",
          "Water dripping from the indoor unit",
          "Unusual rattling, humming, or fan noise",
          "Ice formation on coils or copper lines",
          "AC not turning on or frequent tripping",
          "Foul odour from clogged filters or drain tray",
        ],
        offerings: [
          {
            title: "AC Cleaning & Deep Jet Wash",
            description:
              "We wash filters, flush the drain and check airflow. For heavy dirt on the coils, ask about an AC jet wash in Salem.",
            serviceType: "general-service",
            cta: "Book AC Service",
          },
          {
            title: "AC Repair & Fault Diagnosis",
            description:
              "For AC water leakage repair in Salem, we check the drain tray and pipe for blockages. We also diagnose fan, sensor, capacitor and circuit board faults.",
            serviceType: "repair",
            cta: "Book AC Repair",
          },
          {
            title: "AC Installation in Salem",
            description:
              "Careful mounting of indoor and outdoor units, copper pipe routing, drain alignment, vacuuming, and uninstallation for home shifting.",
            serviceType: "installation",
            cta: "Book Installation",
          },
          {
            title: "AC Gas Refill in Salem & Leak Repair",
            description:
              "Pressure testing and leak inspection across flare joints and coils before refrigerant refilling to help restore cooling performance.",
            serviceType: "gas-refill",
            cta: "Get a Service Quote",
          },
        ],
      },
      {
        id: "refrigerator",
        eyebrow: "Refrigerator Services",
        title: "Fridge Repair in Salem",
        description:
          "Whether your refrigerator is barely cooling, over-freezing fresh food, or cycling noisily, we diagnose single-door, double-door, and frost-free units systematically.",
        image: "/images/service-refrigerator.jpg",
        imageAlt:
          "Technician checking an open refrigerator in a kitchen",
        commonIssuesTitle: "Common refrigerator problems we inspect",
        commonIssues: [
          "Fridge not cooling while freezer stays cold (or neither cools)",
          "Excess ice buildup in frost-free compartments",
          "Water pooling inside drawers or beneath the unit",
          "Compressor clicking repeatedly or running constantly",
          "Loose or torn door rubber gasket letting warm air in",
          "Unusual buzzing or vibration sounds",
        ],
        offerings: [
          {
            title: "Cooling Issue Diagnosis",
            description:
              "Checks covering thermostat calibration, defrost heater and bimetal sensor, evaporator fan motor, dampers, and airflow vents.",
            serviceType: "cooling-issue",
            cta: "Book Cooling Check",
          },
          {
            title: "Compressor & Relay Repair",
            description:
              "Testing overload protectors, start relays, wiring connections, and compressor operation to identify whether repair or replacement is needed.",
            serviceType: "compressor-repair",
            cta: "Get a Service Quote",
          },
          {
            title: "Gas Leak Inspection & Refill",
            description:
              "System pressure checks, leak tracing, and refrigerant servicing when cooling loss is linked to a sealed-system leak.",
            serviceType: "gas-refill",
            cta: "Schedule a Technician Visit",
          },
          {
            title: "Preventive Maintenance & Gasket Care",
            description:
              "Condenser coil dust cleaning, drain pipe clearing, door alignment, and gasket checks to help your refrigerator run smoothly.",
            serviceType: "maintenance",
            cta: "Book Maintenance",
          },
        ],
      },
      {
        id: "washing-machine",
        eyebrow: "Washing Machine Services",
        title: "Washing Machine Repair and Service in Salem",
        description:
          "We service front-load, top-load, and semi-automatic washing machines to resolve drainage blockages, water leaks, drum noise, and incomplete wash cycles.",
        image: "/images/service-washing-machine.jpg",
        imageAlt:
          "Technician inspecting the drain filter on a front-loading washing machine",
        commonIssuesTitle: "Common washing machine problems we inspect",
        commonIssues: [
          "Water not draining out after a wash or rinse cycle",
          "Drum failing to spin or clothes remaining soaking wet",
          "Excessive shaking, banging, or thumping during spin",
          "Water leaking from the door boot, inlet hose, or base",
          "Slow water filling or error codes on the control panel",
          "Detergent residue or damp odour inside the drum",
        ],
        offerings: [
          {
            title: "Drainage & Pump Repair",
            description:
              "Clearing blocked drain hoses, coin traps, and pump impellers, plus testing or replacing faulty drain pumps so water clears properly.",
            serviceType: "drainage-issue",
            cta: "Book Drainage Repair",
          },
          {
            title: "General Service & Drum Care",
            description:
              "Filter cleaning, inlet mesh rinsing, tub hygiene check, hose inspection, and levelling adjustments to reduce odour and wear.",
            serviceType: "general-service",
            cta: "Book Washer Service",
          },
          {
            title: "Mechanical & Electrical Repairs",
            description:
              "Troubleshooting door locks, water inlet valves, drive belts, shock absorbers, pressure switches, and control board faults.",
            serviceType: "repair",
            cta: "Get a Service Quote",
          },
          {
            title: "Installation & Setup",
            description:
              "Connecting inlet and drain hoses securely, removing transit bolts on new washers, and levelling feet on your utility floor.",
            serviceType: "installation",
            cta: "Schedule a Technician Visit",
          },
        ],
      },
    ],
  },
  aboutPage: {
    hero: {
      eyebrow: "Our Team",
      title: "About AC Service Salem",
      subtitle:
        "We focus exclusively on air conditioners, refrigerators, and washing machines — helping households keep essential appliances running safely and reliably.",
      imageAlt:
        "Two technicians in navy uniforms at the appliance workshop",
      badgeTitle: "Focused Specialists",
      badgeSubtitle: "Transparent doorstep service",
    },
    intro: {
      eyebrow: "Who We Are",
      title: "Dedicated Specialists for Everyday Home Appliances",
      paragraphs: [
        "When an air conditioner stops cooling on a warm afternoon, a refrigerator loses temperature, or a washing machine refuses to drain, daily household routines pause immediately. AC Service Salem was built to make dependable doorstep repair and servicing straightforward.",
        "Instead of spreading attention across every electronic gadget, we concentrate strictly on the three appliances that matter most to home comfort and hygiene: air conditioners, refrigerators, and washing machines. That focus keeps our diagnostic process structured, our tools ready, and our communication clear.",
        "Every visit starts with listening to the symptoms you noticed, checking the appliance methodically, and explaining the repair options clearly so you can make an informed decision with no pressure.",
      ],
      imageAlt:
        "Two uniformed AC Service Salem technicians standing inside a bright, well-organized service workshop",
      focusTitle: "What We Service",
      focusItems: [
        "Split & window AC service, repair, gas refill & installation",
        "Single-door, double-door & frost-free refrigerator repair",
        "Front-load, top-load & semi-automatic washing machine care",
      ],
    },
    missionVision: {
      eyebrow: "Mission & Vision",
      title: "Guided by Clarity, Care, and Long-Term Trust",
      missionTitle: "Our Mission",
      missionText:
        "To deliver accurate, transparent, and respectful doorstep appliance service that solves the real cause of breakdowns while keeping customers clearly informed at every step.",
      visionTitle: "Our Vision",
      visionText:
        "To be the home appliance service team households feel comfortable calling back and recommending — known for careful workmanship, honest advice, and dependable follow-through.",
    },
    commitment: {
      eyebrow: "Service Quality & Commitment",
      title: "Standards We Bring to Every Home Visit",
      subtitle:
        "We believe reliable technical work goes hand in hand with neat habits and respectful communication.",
      imageAlt:
        "Technician carefully securing insulated copper refrigerant lines on an outdoor split AC unit",
      pillars: [
        {
          title: "Root-Cause Diagnosis First",
          description:
            "We test components and inspect connections before suggesting part replacements, avoiding guesswork and unnecessary swaps.",
        },
        {
          title: "Upfront Explanation",
          description:
            "You hear what caused the fault, what repair steps are recommended, and the expected cost before any repair begins.",
        },
        {
          title: "Respect for Your Space",
          description:
            "Work areas are kept tidy during servicing, and basic protective care is taken around walls, kitchen floors, and utility corners.",
        },
        {
          title: "Post-Repair Verification",
          description:
            "Before wrapping up, we test cooling, drainage, or spin cycles with you and share simple maintenance habits to reduce repeat issues.",
        },
      ],
    },
    coverage: {
      eyebrow: "Where We Visit",
      title: "Doorstep Service Areas",
      subtitle:
        "Contact our service team to confirm technician availability for your exact locality.",
    },
  },
  contactPage: {
    hero: {
      eyebrow: "Contact Us",
      title: "Book Appliance Service in Salem",
      subtitle:
        "Tell us your appliance problem using the form below to open a prefilled WhatsApp message, or call our service team directly.",
      imageAlt:
        "Technician taking a phone call beside his tool bag",
      badgeTitle: "Direct Service Support",
      badgeSubtitle: "English & Tamil assistance",
    },
    form: {
      title: "Service Enquiry Form",
      subtitle:
        "Required fields help our technician understand your appliance before confirming the visit slot.",
      nameLabel: "Customer Name",
      namePlaceholder: "Enter your full name",
      mobileLabel: "Mobile Number",
      mobilePlaceholder: "e.g. 98765 43210",
      applianceLabel: "Appliance",
      appliancePlaceholder: "Select an appliance",
      serviceTypeLabel: "Service Type",
      serviceTypePlaceholder: "Select service type",
      locationLabel: "Location / Area",
      locationPlaceholder: "Street, locality, or landmark",
      descriptionLabel: "Problem Description",
      descriptionPlaceholder:
        "Briefly describe the issue (e.g. AC not cooling properly, water dripping, washer not draining)",
      submitButton: "Send Enquiry via WhatsApp",
      resetButton: "Clear Form",
      whatsappHelper:
        "Submitting opens WhatsApp with your details prefilled. Review the message before pressing send.",
      successTitle: "WhatsApp message prepared",
      successBody:
        "We opened WhatsApp with your formatted enquiry. If it did not open automatically, use the button below to launch it again.",
      openAgainButton: "Open WhatsApp Again",
      validation: {
        nameRequired: "Please enter your name.",
        nameMin: "Name must be at least 2 characters.",
        mobileRequired: "Please enter your mobile number.",
        mobileInvalid: "Please enter a valid 10-digit Indian mobile number.",
        applianceRequired: "Please select an appliance.",
        serviceTypeRequired: "Please select a service type.",
        locationRequired: "Please enter your area or location.",
        descriptionRequired: "Please briefly describe the issue.",
        descriptionMin: "Please provide at least 10 characters about the issue.",
      },
    },
    info: {
      title: "Contact Our Service Team",
      subtitle:
        "Reach out by phone or WhatsApp during business hours to schedule a technician visit or request a service quote.",
      phoneLabel: "Phone Number",
      whatsappLabel: "WhatsApp",
      emailLabel: "Email",
      addressLabel: "Service Base / Address",
      hoursLabel: "Business Hours",
      areasLabel: "Service Locations",
      callCta: "Call Now",
      whatsappCta: "Chat on WhatsApp",
      hoursList: [
        { day: "24×7 Service Available", time: "Monday – Sunday" },
      ],
      serviceAreasNote:
        "Select a region to see the locations we serve.",
    },
  },
  cta: {
    eyebrow: "Need help with your appliance?",
    title: "Book Your Appliance Service Today.",
    subtitle:
      "Tell us your appliance problem on WhatsApp or give our service team a quick call to schedule a doorstep technician visit.",
    microcopy: "AC • Refrigerator • Washing Machine service and repair only.",
    primaryButton: "Schedule a Technician Visit",
    secondaryButton: "Call Now",
    whatsappButton: "Chat on WhatsApp",
  },
  floating: {
    whatsappAria: "Chat with AC Service Salem on WhatsApp",
    whatsappTooltip: "WhatsApp",
    responsePromise: "We’ll contact you within 5 minutes and arrive within 1 hour.",
    servicePromises: "• We’ll contact you within 5 minutes.\n• We’ll arrive within 1 hour.",
    callAria: "Call AC Service Salem now",
    callTooltip: "Call Now",
    mobileCallLabel: "Call Now",
    mobileWhatsappLabel: "WhatsApp",
    whatsappDefaultMessage:
      "Hello AC Service Salem, I’d like to book a home service visit.",
    whatsappApplianceMessage: {
      ac: "Hello AC Service Salem, I would like to enquire about AC service and repair.",
      refrigerator:
        "Hello AC Service Salem, I would like to enquire about refrigerator service and repair.",
      "washing-machine":
        "Hello AC Service Salem, I would like to enquire about washing machine service and repair.",
    },
  },
  footer: {
    description:
      "Professional doorstep service, repair, and installation for air conditioners, refrigerators, and washing machines.",
    quickLinksTitle: "Quick Links",
    servicesTitle: "Our Services",
    coverage: "In our Salem service areas,",
    arrival: "we’ll be there within 1 hour.",
    contactTitle: "Contact Details",
    acService: "AC Service, Repair & Installation",
    fridgeService: "Refrigerator Repair & Cooling",
    washerService: "Washing Machine Repair",
    copyright: "© {year} AC Service Salem. All rights reserved.",
    disclaimer:
      "Independent appliance repair service. All third-party brand names belong to their respective owners.",
  },
  videos: {
    eyebrow: "Real Doorstep Work",
    title: "Watch Our Service Technicians in Action",
    subtitle:
      "Actual field clips from our AC deep jet washes, outdoor condenser cleaning, refrigerant pressure checks, and washing machine drum servicing.",
    aboutEyebrow: "Proof of Work",
    aboutTitle: "Clean, Careful Work at Every Home",
    aboutSubtitle:
      "A quick look at how our technicians protect your walls, check pressure properly, and deep-clean every unit.",
    serviceSectionTitle: "Real service videos",
    serviceSectionSubtitle: "Tap any clip to watch with full view.",
    realWorkBadge: "Real Work",
    landscapeHeading: "AC Indoor Deep Cleaning Clips",
    portraitHeading: "Outdoor, Gas & Washer Reels",
    watchLabel: "Watch Video",
    playAria: "Play service video",
    closeAria: "Close video player",
    prevAria: "Previous video",
    nextAria: "Next video",
    bookSimilarCta: "Book This Service",
    whatsappCta: "Enquire on WhatsApp",
    categories: {
      all: "All Videos",
      "ac-wash": "AC Jet Wash",
      "ac-gas": "Gas & Outdoor",
      "washing-machine": "Washing Machine",
    },
    items: {
      "ac-jet-wash-indoor": {
        title: "Split AC Deep Jet Wash",
        description:
          "High-pressure indoor coil wash using a protective waterproof jacket and drain hose to keep your walls dry and spotless.",
        tag: "AC Jet Wash",
      },
      "ac-before-cleaning": {
        title: "Before Cleaning: Coil Inspection",
        description:
          "Close-up of dust buildup inside the evaporator fins and blower wheel before deep washing begins.",
        tag: "Before Check",
      },
      "ac-after-cleaning": {
        title: "After Cleaning: Fins & Wipe-Down",
        description:
          "Freshly washed cooling fins checked and wiped cleanly before reassembling the indoor front panel.",
        tag: "After Service",
      },
      "ac-indoor-opening": {
        title: "Split AC Opening & Disassembly",
        description:
          "Careful removal of the indoor front casing and louvers for full access to filters, coils, and drain tray.",
        tag: "Inspection",
      },
      "ac-reassembly": {
        title: "Neat Panel Reassembly",
        description:
          "Securing the front cover and airflow louvers accurately after servicing for quiet, smooth operation.",
        tag: "Finishing",
      },
      "ac-outdoor-jet-wash": {
        title: "Outdoor Condenser Jet Wash",
        description:
          "High-pressure cleaning of rooftop outdoor AC condenser coils to clear dust and improve heat rejection.",
        tag: "Outdoor Wash",
      },
      "ac-gas-refill-gauge": {
        title: "AC Gas Charging & PSI Check",
        description:
          "Monitoring live refrigerant manifold pressure while topping up gas for steady cooling performance.",
        tag: "Gas Refill",
      },
      "ac-gas-pressure-check": {
        title: "Refrigerant Pressure Diagnosis",
        description:
          "Connecting the manifold gauge directly to verify operating pressure and diagnose cooling loss.",
        tag: "Pressure Test",
      },
      "washing-machine-drum-clean": {
        title: "Top-Load Drum Deep Cleaning",
        description:
          "Complete disassembly, pressure washing, and reassembly of a top-load washing machine inner drum and tub.",
        tag: "Drum Clean",
      },
    },
  },
};
