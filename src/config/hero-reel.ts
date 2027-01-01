import type { Locale, ServiceVideoId } from "@/types";

export interface HeroReelScene {
  id: string;
  kind: "video" | "image";
  src: string;
  poster: string;
  startTime?: number;
  durationMs: number;
  orientation: "landscape" | "portrait";
  icon: "sparkles" | "fan" | "gas" | "fridge" | "washer" | "shield";
  videoId?: ServiceVideoId;
  tag: Record<Locale, string>;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
}

/**
 * Ordered storyboard for the homepage Hero explanation video reel.
 * Combines real field service clips with animated Ken Burns photo slides
 * (including Refrigerator care, where no raw video clip exists yet).
 */
export const HERO_REEL_SCENES: readonly HeroReelScene[] = [
  {
    id: "intro",
    kind: "image",
    src: "/images/hero-technician.jpg",
    poster: "/images/hero-technician.jpg",
    durationMs: 3600,
    orientation: "landscape",
    icon: "sparkles",
    tag: {
      en: "Salem • 24×7 Service",
      ta: "சேலம் • 24×7 சேவை",
    },
    title: {
      en: "AC Service Salem Doorstep Care",
      ta: "AC Service Salem வீட்டு வாசல் சேவை",
    },
    caption: {
      en: "AC, Refrigerator & Washing Machine experts at your home.",
      ta: "ஏசி, பிரிட்ஜ் & வாஷிங் மெஷின் நிபுணர்கள் உங்கள் வீட்டிற்கே.",
    },
  },
  {
    id: "ac-jet-wash",
    kind: "video",
    src: "/videos/ac-jet-wash-indoor.mp4",
    poster: "/images/service-ac.jpg",
    startTime: 1.5,
    durationMs: 6500,
    orientation: "landscape",
    icon: "fan",
    videoId: "ac-jet-wash-indoor",
    tag: {
      en: "AC Deep Jet Wash",
      ta: "ஏசி ஜெட் வாஷ்",
    },
    title: {
      en: "Mess-Free Split AC Cleaning",
      ta: "சுவரில் கறை படாத ஏசி சுத்தம்",
    },
    caption: {
      en: "Protective jacket wash clears dust from coils & blower.",
      ta: "பாதுகாப்பு கவர் மூலம் காயில் மற்றும் ப்ளோயர் முழுமையாகச் சுத்தம்.",
    },
  },
  {
    id: "ac-after-clean",
    kind: "video",
    src: "/videos/ac-after-cleaning.mp4",
    poster: "/images/service-ac.jpg",
    startTime: 2.0,
    durationMs: 5000,
    orientation: "landscape",
    icon: "fan",
    videoId: "ac-after-cleaning",
    tag: {
      en: "After Service Check",
      ta: "சேவைக்குப் பின்",
    },
    title: {
      en: "Fresh Fins & Stronger Cooling",
      ta: "சுத்தமான காயில் & அதிக குளிர்",
    },
    caption: {
      en: "Every indoor fin & drain line is wiped and tested clean.",
      ta: "அனைத்து காயில்களும் டிரெயின் குழாயும் சோதித்து முடிக்கப்படும்.",
    },
  },
  {
    id: "ac-gas-check",
    kind: "video",
    src: "/videos/ac-gas-refill-gauge.mp4",
    poster: "/images/ac-installation.jpg",
    startTime: 2.0,
    durationMs: 5500,
    orientation: "portrait",
    icon: "gas",
    videoId: "ac-gas-refill-gauge",
    tag: {
      en: "Gas & Pressure Test",
      ta: "கேஸ் & அழுத்த சோதனை",
    },
    title: {
      en: "Live PSI Gauge Verification",
      ta: "நேரடி PSI கேஜ் பரிசோதனை",
    },
    caption: {
      en: "Leak check first, then accurate refrigerant gas charging.",
      ta: "கசிவு பரிசோதனைக்குப் பின் துல்லியமான கேஸ் நிரப்புதல்.",
    },
  },
  {
    id: "fridge-care",
    kind: "image",
    src: "/images/service-refrigerator.jpg",
    poster: "/images/service-refrigerator.jpg",
    durationMs: 5000,
    orientation: "landscape",
    icon: "fridge",
    tag: {
      en: "Refrigerator Care",
      ta: "பிரிட்ஜ் சேவை",
    },
    title: {
      en: "Cooling, Compressor & Seal Check",
      ta: "குளிரூட்டல் & கம்ப்ரசர் சோதனை",
    },
    caption: {
      en: "Single, double-door & frost-free diagnostics before repair.",
      ta: "சிங்கிள், டபுள்-டோர் & பிராஸ்ட்-ஃப்ரீ தெளிவான பரிசோதனை.",
    },
  },
  {
    id: "washer-drum",
    kind: "video",
    src: "/videos/washing-machine-drum-clean.mp4",
    poster: "/images/service-washing-machine.jpg",
    startTime: 10.0,
    durationMs: 6500,
    orientation: "portrait",
    icon: "washer",
    videoId: "washing-machine-drum-clean",
    tag: {
      en: "Washing Machine",
      ta: "வாஷிங் மெஷின்",
    },
    title: {
      en: "Drum Deep Clean & Drainage Care",
      ta: "டிரம் சுத்தம் & பம்ப் பழுதுபார்ப்பு",
    },
    caption: {
      en: "Front-load, top-load & semi-automatic servicing at home.",
      ta: "ஃப்ரண்ட்-லோட், டாப்-லோட் & செமி-ஆட்டோமேட்டிக் வீட்டு சேவை.",
    },
  },
  {
    id: "outro",
    kind: "image",
    src: "/images/about-team.jpg",
    poster: "/images/about-team.jpg",
    durationMs: 4200,
    orientation: "landscape",
    icon: "shield",
    tag: {
      en: "4.8★ • 500+ Customers",
      ta: "4.8★ • 500+ வாடிக்கையாளர்கள்",
    },
    title: {
      en: "Transparent Diagnosis First",
      ta: "வேலைக்கு முன் தெளிவான விளக்கம்",
    },
    caption: {
      en: "Call or WhatsApp +91 72004 58846 to book a visit today.",
      ta: "முன்பதிவிற்கு அழைக்க / வாட்ஸ்அப்: +91 72004 58846.",
    },
  },
];

export const HERO_REEL_UI_COPY = {
  en: {
    regionLabel: "AC Service Salem service explainer video reel",
    playAria: "Play explainer reel",
    pauseAria: "Pause explainer reel",
    prevAria: "Previous scene",
    nextAria: "Next scene",
    expandLabel: "Full video",
    expandAria: "Watch full video clip with controls",
    jumpToSceneAria: "Go to scene {index}: {title}",
    liveReelBadge: "Explainer Reel",
    playing: "Playing",
    paused: "Paused",
  },
  ta: {
    regionLabel: "AC Service Salem சேவை விளக்க வீடியோ தொகுப்பு",
    playAria: "வீடியோ தொகுப்பை இயக்கவும்",
    pauseAria: "வீடியோ தொகுப்பை நிறுத்தவும்",
    prevAria: "முந்தைய காட்சி",
    nextAria: "அடுத்த காட்சி",
    expandLabel: "முழு வீடியோ",
    expandAria: "முழு வீடியோவைப் பார்க்கவும்",
    jumpToSceneAria: "காட்சி {index}: {title}",
    liveReelBadge: "விளக்க வீடியோ",
    playing: "இயங்குகிறது",
    paused: "நிறுத்தப்பட்டது",
  },
} as const;
