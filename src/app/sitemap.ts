import { servicePaths } from "@/config/service-paths";
import { en } from "@/locales/en";
import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  return [
    {
      url: `${baseUrl}/`,
      images: [`${baseUrl}/images/hero-technician.jpg`],
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      images: [`${baseUrl}/images/hero-services.jpg`],
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...en.servicesPage.sections.map(({ id, image }) => ({
      url: `${baseUrl}${servicePaths[id]}`,
      images: [new URL(image, baseUrl).href],
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/contact`,
      images: [`${baseUrl}/images/hero-contact.jpg`],
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      images: [`${baseUrl}/images/about-team.jpg`],
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
