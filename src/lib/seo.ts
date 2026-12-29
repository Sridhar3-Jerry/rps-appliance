import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "@/config/business";
import type { FaqItem } from "@/types";

export function getSiteUrl(): string {
  return BUSINESS_CONFIG.siteUrl.replace(/\/+$/, "");
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: "/" | "/services" | "/about" | "/contact";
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
  const canonicalUrl = `${siteUrl}${path === "/" ? "" : path}`;
  const absoluteImage = `${siteUrl}${ogImage}`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
        "ta-IN": canonicalUrl,
        "x-default": canonicalUrl,
      },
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
      alternateLocale: ["ta_IN"],
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 900,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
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
    logo: `${siteUrl}/images/rps-logo.png`,
    image: [
      `${siteUrl}/images/hero-technician.jpg`,
      `${siteUrl}/images/hero-services.jpg`,
      `${siteUrl}/images/rps-logo.png`,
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
    areaServed: [
      ...BUSINESS_CONFIG.serviceAreas.en.map((district) => ({
        "@type": "AdministrativeArea",
        name: `${district} District`,
      })),
      {
        "@type": "AdministrativeArea",
        name: BUSINESS_CONFIG.address.region,
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS_CONFIG.contact.phoneHref,
      contactType: "customer service",
      areaServed: "IN",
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
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Air Conditioner (AC) Service, Repair, Gas Refill & Installation",
            url: `${siteUrl}/services#ac`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Refrigerator Cooling, Compressor Repair & Maintenance",
            url: `${siteUrl}/services#refrigerator`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Washing Machine Service, Drainage & General Repair",
            url: `${siteUrl}/services#washing-machine`,
          },
        },
      ],
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "/" : item.path}`,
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
