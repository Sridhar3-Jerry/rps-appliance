import type { ApplianceKey } from "@/types";
import { servicePaths } from "@/config/service-paths";
import { FaqSection } from "@/components/sections/FaqSection";
import { ServicesDetailSection } from "@/components/sections/ServicesDetailSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  getSiteUrl,
} from "@/lib/seo";
import { en } from "@/locales/en";

function getService(appliance: ApplianceKey) {
  const section = en.servicesPage.sections.find(({ id }) => id === appliance);
  if (!section) throw new Error("Missing service: " + appliance);
  return section;
}

export function serviceMetadata(appliance: ApplianceKey) {
  const section = getService(appliance);
  const descriptions = {
    ac: "Book split or window AC repair in Salem for weak cooling, water leaks or unusual noise. Choose deep jet wash, installation, leak repair or gas refill.",
    refrigerator:
      "Fridge not cooling or building up ice? Book refrigerator repair in Salem for cooling checks, compressor faults, gas leaks and door seal problems.",
    "washing-machine":
      "Arrange washing machine repair in Salem for drainage, spin or leakage problems. We service front-load, top-load and semi-automatic machines.",
  };
  const titles = {
    ac: "AC Repair Salem | Split & Window AC Service in Salem",
    refrigerator: "Fridge Repair Salem | Refrigerator Service & Maintenance",
    "washing-machine": "Washing Machine Repair Salem | Front & Top Load Service",
  };
  return buildPageMetadata({
    path: servicePaths[section.id],
    title: titles[section.id],
    description: descriptions[section.id],
    ogImage: section.image,
    ogImageAlt: section.imageAlt,
  });
}

export function ServicePage({ appliance }: { appliance: ApplianceKey }) {
  const section = getService(appliance);
  const path = servicePaths[section.id];
  const url = getSiteUrl() + path;
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: section.eyebrow, path },
  ]);
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: section.title,
    serviceType: section.eyebrow,
    mainEntityOfPage: url,
    description: section.description,
    image: getSiteUrl() + section.image,
    provider: { "@id": `${getSiteUrl()}/#localbusiness` },
    areaServed: BUSINESS_CONFIG.serviceAreas.en,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: section.eyebrow,
      itemListElement: section.offerings.map(
        ({ title, description, serviceType }) => ({
          "@type": "Offer",
          url: `${url}#${serviceType}`,
          itemOffered: { "@type": "Service", name: title, description },
        }),
      ),
    },
  };
  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={service} />
      <ServicesDetailSection appliance={section.id} />
      <FaqSection appliance={appliance} />
      <ContactCtaSection />
    </>
  );
}
