import type { Testimonial } from "@/types";

/**
 * Display count shown on the hero rating badge and testimonial summary card.
 * Update this value alongside the customer testimonials below anytime.
 */
export const TESTIMONIALS_DISPLAY_COUNT = "500+";

/**
 * Static customer testimonials displayed in the homepage carousel when live
 * Google Places API credentials are not configured.
 *
 * Replace these sample entries with real customer feedback anytime.
 * The hero average star rating and percentage breakdown are calculated
 * automatically from this list (16×5★ + 4×4★ = 4.8 / 5 average).
 */
export const STATIC_TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "karthik-linemedu",
    name: { en: "Karthik Sundaram", ta: "கார்த்திக் சுந்தரம்" },
    location: { en: "Linemedu, Salem", ta: "லைன்மேடு, சேலம்" },
    appliance: "ac",
    rating: 5,
    text: {
      en: "Booked a split AC jet wash and cooling check. The technician covered the wall neatly with a protective jacket, explained why airflow had dropped, and left the room spotless. Cooling improved immediately.",
      ta: "ஸ்ப்ளிட் ஏசி ஜெட் வாஷ் மற்றும் குளிரூட்டல் பரிசோதனைக்கு முன்பதிவு செய்தேன். சுவரில் தண்ணீர் படாமல் பாதுகாப்பு கவர் போட்டு சுத்தமாகச் சேவை செய்தார்கள். உடனே குளிரூட்டல் நன்றாக அதிகரித்தது.",
    },
    dateLabel: { en: "2 days ago", ta: "2 நாட்களுக்கு முன்" },
  },
  {
    id: "priya-fairlands",
    name: { en: "Priya Lakshmi", ta: "பிரியா லட்சுமி" },
    location: { en: "Fairlands, Salem", ta: "ஃபேர்லேண்ட்ஸ், சேலம்" },
    appliance: "refrigerator",
    rating: 5,
    text: {
      en: "Our double-door fridge stopped cooling in the lower compartment. They checked the sensor and airflow vent thoroughly, told us the exact issue and cost before replacing anything, and tested it properly before leaving.",
      ta: "எங்கள் டபுள்-டோர் பிரிட்ஜின் கீழ் பகுதி குளிராமல் இருந்தது. சென்சார் மற்றும் காற்றோட்டப் பகுதியை நன்றாகச் சோதித்து, செலவு விவரத்தை முன்கூட்டியே விளக்கிச் சரிசெய்து கொடுத்தார்கள்.",
    },
    dateLabel: { en: "5 days ago", ta: "5 நாட்களுக்கு முன்" },
  },
  {
    id: "suresh-hasthampatti",
    name: { en: "Suresh Babu", ta: "சுரேஷ் பாபு" },
    location: { en: "Hasthampatti, Salem", ta: "அஸ்தம்பட்டி, சேலம்" },
    appliance: "washing-machine",
    rating: 5,
    text: {
      en: "Front-load washing machine was not draining water during the spin cycle. They arrived on the promised time slot, cleared the blocked drain pump, checked the inlet filter, and ran a test spin right in front of us.",
      ta: "ஃப்ரண்ட்-லோட் வாஷிங் மெஷினில் தண்ணீர் வெளியேறவில்லை. சொன்ன நேரத்திற்கு வந்து அடைந்திருந்த பம்பைச் சுத்தம் செய்து, எங்கள் முன்னாலேயே சோதனை ஓட்டம் செய்து காட்டினார்கள்.",
    },
    dateLabel: { en: "1 week ago", ta: "1 வாரத்திற்கு முன்" },
  },
  {
    id: "meena-alagapuram",
    name: { en: "Meenakshi R.", ta: "மீனாட்சி ஆர்." },
    location: { en: "Alagapuram, Salem", ta: "அழகாபுரம், சேலம்" },
    appliance: "ac",
    rating: 4,
    text: {
      en: "Good AC gas leak inspection and pressure check. Instead of just topping up gas, they found a loose flare nut joint first and fixed it properly. Polite communication in Tamil throughout.",
      ta: "ஏசி கேஸ் கசிவு மற்றும் அழுத்த சோதனையைச் சரியாகச் செய்தார்கள். வெறுமனே கேஸ் நிரப்பாமல் தளர்வான இணைப்பைக் கண்டறிந்து சரிசெய்தார்கள். தமிழ் மொழியில் தெளிவாக விளக்கினார்கள்.",
    },
    dateLabel: { en: "1 week ago", ta: "1 வாரத்திற்கு முன்" },
  },
  {
    id: "vijay-swarnapuri",
    name: { en: "Vijayakumar N.", ta: "விஜயகுமார் என்." },
    location: { en: "Swarnapuri, Salem", ta: "சொர்ணபுரி, சேலம்" },
    appliance: "refrigerator",
    rating: 5,
    text: {
      en: "Quick doorstep visit for a noisy compressor issue on our fridge. They diagnosed a worn start relay instead of pushing an expensive part replacement. Very honest and straightforward service.",
      ta: "பிரிட்ஜ் கம்ப்ரசர் சத்தத்திற்காக விரைவாக வீட்டிற்கு வந்தார்கள். தேவையில்லாத பெரிய பாகத்தை மாற்றச் சொல்லாமல், ரிலே கோளாறை மட்டும் சரியாகக் கண்டறிந்து சரிசெய்தார்கள். மிகவும் நேர்மையான சேவை.",
    },
    dateLabel: { en: "2 weeks ago", ta: "2 வாரங்களுக்கு முன்" },
  },
  {
    id: "anitha-gugai",
    name: { en: "Anitha Selvam", ta: "அனிதா செல்வம்" },
    location: { en: "Gugai, Salem", ta: "குகை, சேலம்" },
    appliance: "washing-machine",
    rating: 5,
    text: {
      en: "Had our top-load washing machine drum deep-cleaned because of detergent buildup and damp smell. The technician disassembled and washed the inner drum neatly. Clothes come out fresh again.",
      ta: "துர்நாற்றம் மற்றும் அழுக்குப் படிந்திருந்த டாப்-லோட் வாஷிங் மெஷின் டிரம்மைக் கழற்றிச் சுத்தம் செய்தார்கள். மிகவும் கவனமாக வேலை செய்தார்கள், இப்போது துணிகள் புத்துணர்ச்சியாக வருகின்றன.",
    },
    dateLabel: { en: "2 weeks ago", ta: "2 வாரங்களுக்கு முன்" },
  },
  {
    id: "senthil-shevapet",
    name: { en: "Senthil Nathan", ta: "செந்தில் நாதன்" },
    location: { en: "Shevapet, Salem", ta: "செவ்வாய்ப்பேட்டை, சேலம்" },
    appliance: "ac",
    rating: 5,
    text: {
      en: "Called them late evening when our bedroom split AC started dripping water on the wall. The drain tray blockage was cleared cleanly and they even checked the pipe slope to prevent it happening again.",
      ta: "படுக்கையறை ஸ்ப்ளிட் ஏசியிலிருந்து தண்ணீர் வடிந்தபோது மாலை நேரத்தில் அழைத்தேன். டிரெயின் குழாய் அடைப்பை நீக்கி மீண்டும் வடியாமல் இருக்கச் சரிபார்த்தார்கள்.",
    },
    dateLabel: { en: "3 weeks ago", ta: "3 வாரங்களுக்கு முன்" },
  },
  {
    id: "divya-fiveroads",
    name: { en: "Divya Bharathi", ta: "திவ்யா பாரதி" },
    location: { en: "Five Roads, Salem", ta: "ஃபைவ் ரோட்ஸ், சேலம்" },
    appliance: "refrigerator",
    rating: 5,
    text: {
      en: "Our frost-free refrigerator had thick ice piling up at the back panel. RPS Appliances replaced the faulty defrost sensor, cleaned the drain pipe, and explained how to keep airflow clear.",
      ta: "பிராஸ்ட்-ஃப்ரீ பிரிட்ஜின் பின்புறத்தில் அதிக ஐஸ் படிந்தது. பழுதான டிஃப்ராஸ்ட் சென்சாரை மாற்றி டிரெயின் குழாயைச் சுத்தம் செய்து பராமரிப்பு ஆலோசனையும் வழங்கினார்கள்.",
    },
    dateLabel: { en: "3 weeks ago", ta: "3 வாரங்களுக்கு முன்" },
  },
  {
    id: "manoj-meyyanur",
    name: { en: "Manoj Kumar", ta: "மனோஜ் குமார்" },
    location: { en: "Meyyanur, Salem", ta: "மெய்யனூர், சேலம்" },
    appliance: "ac",
    rating: 5,
    text: {
      en: "Shifted our inverter AC to a new house in Meyyanur. Uninstallation, copper pipe routing, wall-bracket mounting, and vacuuming were all done carefully with zero mess.",
      ta: "மெய்யனூரில் புதிய வீட்டிற்கு எங்கள் இன்வெர்ட்டர் ஏசியை இடமாற்றம் செய்தார்கள். கழற்றுவது, பைப் அமைப்பு மற்றும் பொருத்துவது அனைத்தையும் மிகவும் நேர்த்தியாகச் செய்தார்கள்.",
    },
    dateLabel: { en: "1 month ago", ta: "1 மாதத்திற்கு முன்" },
  },
  {
    id: "kavitha-suramangalam",
    name: { en: "Kavitha Moorthy", ta: "கவிதா மூர்த்தி" },
    location: { en: "Suramangalam, Salem", ta: "சூரமங்கலம், சேலம்" },
    appliance: "washing-machine",
    rating: 4,
    text: {
      en: "Semi-automatic washer was making loud rattling sounds during spin. They inspected the balance ring, tightened the base feet, and swapped a worn buffer neatly. Works much quieter now.",
      ta: "செமி-ஆட்டோமேட்டிக் வாஷிங் மெஷின் சுழலும் போது அதிக சத்தம் வந்தது. பேலன்ஸ் மற்றும் அடிப்பாகத்தைச் சரிபார்த்துப் பழுது நீக்கினார்கள். இப்போது சத்தம் குறைவாக உள்ளது.",
    },
    dateLabel: { en: "1 month ago", ta: "1 மாதத்திற்கு முன்" },
  },
  {
    id: "arun-ammapet",
    name: { en: "Arun Prasad", ta: "அருண் பிரசாத்" },
    location: { en: "Ammapet, Salem", ta: "அம்மாபேட்டை, சேலம்" },
    appliance: "ac",
    rating: 5,
    text: {
      en: "Very happy with the outdoor condenser rooftop jet wash. Dust was completely blocking heat release and our power bill was rising. After the wash, the room cools in half the time.",
      ta: "மொட்டை மாடியில் இருந்த வெளிப்புற ஏசி யூனிட்டை ஜெட் வாஷ் செய்து தூசியை முழுமையாக நீக்கினார்கள். சேவைக்குப் பிறகு அறை மிக விரைவாகக் குளிர்கிறது.",
    },
    dateLabel: { en: "1 month ago", ta: "1 மாதத்திற்கு முன்" },
  },
  {
    id: "lakshmi-kondalampatti",
    name: { en: "Lakshmi Narayanan", ta: "லட்சுமி நாராயணன்" },
    location: { en: "Kondalampatti, Salem", ta: "கொண்டலாம்பட்டி, சேலம்" },
    appliance: "refrigerator",
    rating: 5,
    text: {
      en: "Door gasket on our single-door fridge had gone loose and was leaking cool air. They aligned the door hinge and fitted a proper seal so the compressor stopped running non-stop.",
      ta: "சிங்கிள்-டோர் பிரிட்ஜ் கதவு சீல் தளர்ந்ததால் குளிர் காற்று வெளியேறியது. கதவு சீரமைத்துப் புதிய சீல் பொருத்தியதால் கம்ப்ரசர் இயல்பாகச் செயல்படுகிறது.",
    },
    dateLabel: { en: "1 month ago", ta: "1 மாதத்திற்கு முன்" },
  },
  {
    id: "deepak-narasothipatti",
    name: { en: "Deepak Raj", ta: "தீபக் ராஜ்" },
    location: { en: "Narasothipatti, Salem", ta: "நரசோத்திப்பட்டி, சேலம்" },
    appliance: "washing-machine",
    rating: 5,
    text: {
      en: "Booked via WhatsApp using the quick problem selector — super smooth! Technician came with the exact inlet valve part needed and got our front-load washer running the same afternoon.",
      ta: "வாட்ஸ்அப் வழியாக எளிதாக முன்பதிவு செய்தேன். தொழில்நுட்ப நிபுணர் தேவையான இன்லெட் வால்வு பாகத்துடன் வந்து அன்றே வாஷிங் மெஷினைச் சரிசெய்து கொடுத்தார்கள்.",
    },
    dateLabel: { en: "2 months ago", ta: "2 மாதங்களுக்கு முன்" },
  },
  {
    id: "revathi-seelanaickenpatti",
    name: { en: "Revathi P.", ta: "ரேவதி பி." },
    location: { en: "Seelanaickenpatti, Salem", ta: "சீலநாயக்கன்பட்டி, சேலம்" },
    appliance: "ac",
    rating: 4,
    text: {
      en: "Good preventive maintenance service for both of our home split ACs before peak summer. Neat work habits and clear explanation of the capacitor reading before replacing one weak unit.",
      ta: "கோடைக் காலத்திற்கு முன் எங்கள் வீட்டின் இரண்டு ஏசிகளுக்கும் பராமரிப்பு சேவை செய்தார்கள். பலவீனமான கப்பாசிட்டரைச் சோதித்துக் காட்டிய பின் மாற்றினார்கள்.",
    },
    dateLabel: { en: "2 months ago", ta: "2 மாதங்களுக்கு முன்" },
  },
  {
    id: "prakash-omalur",
    name: { en: "Prakash Velu", ta: "பிரகாஷ் வேலு" },
    location: { en: "Omalur, Salem", ta: "ஓமலூர், சேலம்" },
    appliance: "refrigerator",
    rating: 5,
    text: {
      en: "Water was pooling under the vegetable tray inside our fridge. They quickly traced a frozen drain line behind the evaporator cover, cleared it properly, and wiped the interior dry.",
      ta: "பிரிட்ஜின் காய்கறி டிரேயின் கீழ் தண்ணீர் தேங்கியது. பின்புற டிரெயின் குழாய் அடைப்பைக் கண்டறிந்து சுத்தம் செய்து சரிசெய்து கொடுத்தார்கள்.",
    },
    dateLabel: { en: "2 months ago", ta: "2 மாதங்களுக்கு முன்" },
  },
  {
    id: "nandhini-attur",
    name: { en: "Nandhini K.", ta: "நந்தினி கே." },
    location: { en: "Attur Road, Salem", ta: "ஆத்தூர் ரோடு, சேலம்" },
    appliance: "washing-machine",
    rating: 5,
    text: {
      en: "New washing machine setup and levelling was handled carefully. They removed all transit bolts, connected the inlet hose without leaks, and walked us through the drain filter cleaning steps.",
      ta: "புதிய வாஷிங் மெஷினைப் பாதுகாப்பாக நிறுவிச் சமன்படுத்தினார்கள். டிரான்சிட் போல்ட்களை நீக்கி நீர் கசிவு இல்லாமல் இணைத்துப் பராமரிப்பு முறையையும் விளக்கினார்கள்.",
    },
    dateLabel: { en: "2 months ago", ta: "2 மாதங்களுக்கு முன்" },
  },
  {
    id: "ramesh-rasipuram",
    name: { en: "Ramesh Kumar", ta: "ரமேஷ் குமார்" },
    location: { en: "Rasipuram, Namakkal", ta: "ராசிபுரம், நாமக்கல்" },
    appliance: "ac",
    rating: 5,
    text: {
      en: "Reliable service even for our family home outside Salem city. Our window AC stopped turning on and they fixed the loose power relay quickly with honest pricing.",
      ta: "சேலம் நகருக்கு வெளியே உள்ள எங்கள் வீட்டிற்கும் வந்து நம்பகமான சேவை வழங்கினார்கள். விண்டோ ஏசி ஆன் ஆகாத பிரச்சனையை நியாயமான கட்டணத்தில் சரிசெய்தார்கள்.",
    },
    dateLabel: { en: "3 months ago", ta: "3 மாதங்களுக்கு முன்" },
  },
  {
    id: "suganya-namakkal",
    name: { en: "Suganya Mohan", ta: "சுகன்யா மோகன்" },
    location: { en: "Namakkal", ta: "நாமக்கல்" },
    appliance: "refrigerator",
    rating: 4,
    text: {
      en: "Respectful staff and clear communication from call to repair completion. Our side-by-side fridge condenser coil was thoroughly cleaned and cooling stabilized within a couple of hours.",
      ta: "அழைப்பு முதல் பணி முடியும் வரை மரியாதையான அணுகுமுறை. சைட்-பை-சைட் பிரிட்ஜ் காயிலை நன்றாகச் சுத்தம் செய்ததால் குளிரூட்டல் சீரானது.",
    },
    dateLabel: { en: "3 months ago", ta: "3 மாதங்களுக்கு முன்" },
  },
  {
    id: "ganesh-yercaud",
    name: { en: "Ganesh Murugan", ta: "கணேஷ் முருகன்" },
    location: { en: "Yercaud Foothills, Salem", ta: "ஏற்காடு அடிவாரம், சேலம்" },
    appliance: "washing-machine",
    rating: 5,
    text: {
      en: "Top-load washing machine showed a door-lock error mid-cycle. RPS diagnosed the sensor switch quickly, replaced it neatly, and tested wash, rinse, and spin cycles before heading out.",
      ta: "டாப்-லோட் வாஷிங் மெஷினில் டோர்-லாக் பிழை காட்டியது. சுவிட்ச் கோளாறை உடனே கண்டறிந்து மாற்றி, அனைத்து சுழற்சிகளையும் இயக்கிச் சோதித்தார்கள்.",
    },
    dateLabel: { en: "3 months ago", ta: "3 மாதங்களுக்கு முன்" },
  },
  {
    id: "brinda-erode",
    name: { en: "Brinda S.", ta: "பிருந்தா எஸ்." },
    location: { en: "Erode Road, Sankagiri", ta: "ஈரோடு ரோடு, சங்ககிரி" },
    appliance: "ac",
    rating: 5,
    text: {
      en: "Very impressed by the neatness and patience of the team. They showed live manifold gauge readings during our AC gas refill and made sure the indoor room cooled evenly before wrapping up.",
      ta: "ஏசி கேஸ் நிரப்பும்போது கேஜ் அளவை நேரடியாகக் காண்பித்துத் தெளிவாக விளக்கினார்கள். அறை முழுவதும் சீராகக் குளிர்வதை உறுதிசெய்த பிறகே சென்றார்கள்.",
    },
    dateLabel: { en: "3 months ago", ta: "3 மாதங்களுக்கு முன்" },
  },
];

export interface RatingBreakdownItem {
  stars: number;
  count: number;
  percentage: number;
}

export interface TestimonialsSummary {
  averageRating: number;
  totalCount: number;
  displayCountLabel: string;
  breakdown: RatingBreakdownItem[];
}

export function getTestimonialsSummary(
  testimonials: readonly Testimonial[] = STATIC_TESTIMONIALS
): TestimonialsSummary {
  const totalCount = testimonials.length;
  if (totalCount === 0) {
    return {
      averageRating: 0,
      totalCount: 0,
      displayCountLabel: TESTIMONIALS_DISPLAY_COUNT,
      breakdown: [5, 4, 3, 2, 1].map((stars) => ({
        stars,
        count: 0,
        percentage: 0,
      })),
    };
  }

  const sum = testimonials.reduce(
    (acc, item) => acc + Math.max(0, Math.min(5, item.rating)),
    0
  );
  const averageRating = Number((sum / totalCount).toFixed(1));

  const breakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = testimonials.filter(
      (item) => Math.round(item.rating) === stars
    ).length;
    return {
      stars,
      count,
      percentage: Math.round((count / totalCount) * 100),
    };
  });

  return {
    averageRating,
    totalCount,
    displayCountLabel: TESTIMONIALS_DISPLAY_COUNT,
    breakdown,
  };
}
