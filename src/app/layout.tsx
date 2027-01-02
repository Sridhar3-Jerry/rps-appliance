import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Tamil } from "next/font/google";
import type { ReactNode } from "react";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";
import { FloatingContactButtons } from "@/components/layout/FloatingContactButtons";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  buildLocalBusinessSchema,
  buildWebSiteSchema,
  getSiteUrl,
} from "@/lib/seo";
import { en } from "@/locales/en";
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
  metadataBase: new URL(getSiteUrl()),
  title: { default: en.meta.home.title, template: "%s | AC Service Salem" },
  alternates: { canonical: "/" },
  openGraph: {
    title: en.meta.home.title,
    description: en.meta.home.description,
    url: "/",
    siteName: BUSINESS_CONFIG.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/hero-technician.jpg", alt: en.home.hero.imageAlt }],
  },
  icons: {
    icon: { url: "/icon.png", sizes: "192x192", type: "image/png" },
    shortcut: "/favicon.ico",
    apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
  },
  description: en.meta.home.description,
  applicationName: BUSINESS_CONFIG.name,
  authors: [{ name: BUSINESS_CONFIG.name }],
  creator: BUSINESS_CONFIG.name,
  publisher: BUSINESS_CONFIG.name,
  category: "Home Appliance Repair Service",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  keywords: [
    "AC Service Salem",
    "AC repair Salem",
    "AC installation Salem",
    "AC gas refill Salem",
    "refrigerator repair Salem",
    "fridge service Salem",
    "washing machine repair Salem",
    "washing machine service Salem",
    "24x7 AC repair Salem",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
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

const localBusinessSchema = buildLocalBusinessSchema();
const webSiteSchema = buildWebSiteSchema();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSansTamil.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH_SCRIPT }} />
        <JsonLd data={localBusinessSchema} />
        <JsonLd data={webSiteSchema} />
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
