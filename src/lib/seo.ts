import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "@/config/business";
import { en } from "@/locales/en";
import type { ApplianceKey, FaqItem } from "@/types";

export function getSiteUrl(): string {
  const value = BUSINESS_CONFIG.siteUrl;
  const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
  return url.origin;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: "/" | "/services" | "/about" | "/contact" | `/services/${ApplianceKey}`;
  keywords?: string[];
  ogImage?: string;
  ogImageAlt?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = "/images/hero-technician.jpg",
  ogImageAlt = `${BUSINESS_CONFIG.name} technician servicing home appliances in Salem`,
}: PageMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}${path}`;
  const absoluteImage = `${siteUrl}${ogImage}`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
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
    openGraph: {
      type: "website",
      siteName: BUSINESS_CONFIG.name,
      title,
      description,
      url: canonicalUrl,
      locale: "en_IN",
      images: [
        {
          url: absoluteImage,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: absoluteImage, alt: ogImageAlt }],
    },
  };
}

export function buildWebSiteSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: BUSINESS_CONFIG.name,
    url: `${siteUrl}/`,
    inLanguage: ["en-IN", "ta-IN"],
    publisher: {
      "@id": `${siteUrl}/#localbusiness`,
    },
  };
}

export function buildLocalBusinessSchema() {
  const siteUrl = getSiteUrl();
  const hasRealEmail =
    Boolean(BUSINESS_CONFIG.contact.email) &&
    !BUSINESS_CONFIG.contact.email.endsWith(".example");

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#localbusiness`,
    name: BUSINESS_CONFIG.legalName,
    description:
      "24×7 doorstep home appliance service, repair, installation, and maintenance in Salem specializing in air conditioners, refrigerators, and washing machines.",
    url: `${siteUrl}/`,
    logo: `${siteUrl}/images/ac-service-salem.png`,
    image: [
      `${siteUrl}/images/hero-technician.jpg`,
      `${siteUrl}/images/hero-services.jpg`,
      `${siteUrl}/images/ac-service-salem.png`,
    ],
    telephone: BUSINESS_CONFIG.contact.phoneHref,
    ...(hasRealEmail ? { email: BUSINESS_CONFIG.contact.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_CONFIG.address.streetAddress,
      addressLocality: "Salem",
      addressRegion: BUSINESS_CONFIG.address.region,
      postalCode: BUSINESS_CONFIG.address.postalCode,
      addressCountry: BUSINESS_CONFIG.address.country,
    },
    areaServed: BUSINESS_CONFIG.serviceAreas.en,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS_CONFIG.contact.phoneHref,
      contactType: "customer service",
      areaServed: BUSINESS_CONFIG.serviceAreas.en,
      availableLanguage: ["English", "Tamil"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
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
    },
    openingHoursSpecification: BUSINESS_CONFIG.hours.openingHoursSpecification,
    knowsLanguage: ["en", "ta"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Home Appliance Services",
      itemListElement: en.servicesPage.sections.map((section) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${siteUrl}/services/${section.id}#service`,
          name: section.title,
          url: `${siteUrl}/services/${section.id}`,
        },
      })),
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
