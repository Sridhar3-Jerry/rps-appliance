import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "@/config/business";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: "/" | "/services" | "/about" | "/contact";
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = `${BUSINESS_CONFIG.siteUrl}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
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
          url: `${BUSINESS_CONFIG.siteUrl}/images/hero-technician.jpg`,
          width: 1200,
          height: 900,
          alt: `${BUSINESS_CONFIG.name} technician inspecting a split air conditioner`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${BUSINESS_CONFIG.siteUrl}/images/hero-technician.jpg`],
    },
  };
}
