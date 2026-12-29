import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Tamil } from "next/font/google";
import type { ReactNode } from "react";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";
import { FloatingContactButtons } from "@/components/layout/FloatingContactButtons";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BUSINESS_CONFIG } from "@/config/business";
import { ContactContextProvider } from "@/providers/ContactContextProvider";
import { LanguageProvider } from "@/providers/LanguageProvider";
import { MotionConfigProvider } from "@/providers/MotionConfigProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-tamil",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0d52c7" },
    { media: "(prefers-color-scheme: dark)", color: "#07101f" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_CONFIG.siteUrl),
  title: {
    default: "RPS Appliances | AC, Refrigerator & Washing Machine Repair Service",
    template: "%s",
  },
  description:
    "Professional doorstep service, repair, installation, and maintenance for air conditioners, refrigerators, and washing machines.",
  applicationName: BUSINESS_CONFIG.name,
  keywords: [
    "RPS Appliances",
    "AC service",
    "AC repair",
    "AC installation",
    "AC gas refill",
    "refrigerator repair",
    "fridge service",
    "washing machine repair",
    "washing machine service",
    "home appliance repair",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

const NO_FLASH_SCRIPT = `
(function() {
  try {
    var theme = localStorage.getItem('rps-theme');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
    var lang = localStorage.getItem('rps-lang');
    if (lang === 'ta' || lang === 'en') {
      document.documentElement.lang = lang;
    }
  } catch (e) {}
})();
`;

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS_CONFIG.legalName,
  description:
    "Doorstep home appliance service, repair, installation, and maintenance specializing exclusively in air conditioners, refrigerators, and washing machines.",
  url: BUSINESS_CONFIG.siteUrl,
  image: `${BUSINESS_CONFIG.siteUrl}/images/hero-technician.jpg`,
  ...(BUSINESS_CONFIG.usingPlaceholderContacts
    ? {}
    : {
        telephone: BUSINESS_CONFIG.contact.phoneHref,
        email: BUSINESS_CONFIG.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_CONFIG.address.streetAddress,
          addressLocality: BUSINESS_CONFIG.address.locality,
          addressRegion: BUSINESS_CONFIG.address.region,
          postalCode: BUSINESS_CONFIG.address.postalCode,
          addressCountry: BUSINESS_CONFIG.address.country,
        },
        openingHoursSpecification:
          BUSINESS_CONFIG.hours.openingHoursSpecification,
      }),
  areaServed: BUSINESS_CONFIG.address.region,
  knowsLanguage: ["en", "ta"],
  serviceType: [
    "Air Conditioner Service, Repair and Installation",
    "Refrigerator Service and Repair",
    "Washing Machine Service and Repair",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSansTamil.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[var(--bg-page)] text-[var(--text-primary)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-[var(--brand-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <ThemeProvider>
          <LanguageProvider>
            <ContactContextProvider>
              <MotionConfigProvider>
                <Header />
                <main
                  id="main-content"
                  className="flex min-h-0 flex-1 flex-col"
                >
                  {children}
                </main>
                <Footer />
                <FloatingContactButtons />
              </MotionConfigProvider>
            </ContactContextProvider>
          </LanguageProvider>
        </ThemeProvider>

        <TrackingScripts />
      </body>
    </html>
  );
}
