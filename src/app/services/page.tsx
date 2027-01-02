import { servicePaths } from "@/config/service-paths";
import { serviceAreas } from "@/config/service-areas";
import type { Metadata } from "next";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { ProblemSelectorSection } from "@/components/sections/ProblemSelectorSection";
import { ServiceGallery } from "@/components/sections/ServiceGallery";
import { ServicesDetailSection } from "@/components/sections/ServicesDetailSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, getSiteUrl } from "@/lib/seo";
import { en } from "@/locales/en";

export const metadata: Metadata = buildPageMetadata({
  title: en.meta.services.title,
  description: en.meta.services.description,
  path: "/services",
  ogImage: "/images/hero-services.jpg",
  ogImageAlt: en.servicesPage.hero.imageAlt,
  keywords: [
    "AC jet wash Salem",
    "AC gas refill Salem",
    "AC installation Salem",
    "fridge compressor repair Salem",
    "refrigerator cooling repair Salem",
    "washing machine drum cleaning Salem",
    "washing machine repair Salem",
  ],
});

const siteUrl = getSiteUrl();

const servicesBreadcrumb = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

const servicesCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: en.meta.services.title,
  description: en.meta.services.description,
  url: `${siteUrl}/services`,
  about: {
    "@id": `${siteUrl}/#localbusiness`,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: en.servicesPage.sections.map((section, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        "@id": `${siteUrl}${servicePaths[section.id]}#service`,
        name: section.title,
        description: section.description,
        url: `${siteUrl}${servicePaths[section.id]}`,
        provider: {
          "@id": `${siteUrl}/#localbusiness`,
        },
        areaServed: serviceAreas.en,
      },
    })),
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesBreadcrumb} />
      <JsonLd data={servicesCatalogSchema} />
      <ServicesDetailSection />
      <ServiceGallery />
      <ProblemSelectorSection />
      <ContactCtaSection />
    </>
  );
}
