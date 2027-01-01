import { notFound } from "next/navigation";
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

type Props = { params: Promise<{ appliance: string }> };

export function generateStaticParams() {
  return en.servicesPage.sections.map(({ id }) => ({ appliance: id }));
}

async function getService(params: Props["params"]) {
  const { appliance } = await params;
  return (
    en.servicesPage.sections.find(({ id }) => id === appliance) ?? notFound()
  );
}

export async function generateMetadata({ params }: Props) {
  const section = await getService(params);
  const descriptions = {
    ac: "Book split or window AC repair in Salem for weak cooling, water leaks or unusual noise. Ask about cleaning, installation, shifting and gas refills.",
    refrigerator:
      "Fridge not cooling or building up ice? Book refrigerator repair in Salem for cooling checks, compressor faults, gas leaks and door seal problems.",
    "washing-machine":
      "Arrange washing machine repair in Salem for drainage, spin or leakage problems. We service front-load, top-load and semi-automatic machines.",
  };
  return buildPageMetadata({
    path: `/services/${section.id}`,
    title: `${en.appliancesShort[section.id]} Repair & Service | ${BUSINESS_CONFIG.name}`,
    description: descriptions[section.id],
    ogImage: section.image,
    ogImageAlt: section.imageAlt,
  });
}

export default async function ServicePage({ params }: Props) {
  const section = await getService(params);
  const path = `/services/${section.id}`;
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
      <ContactCtaSection />
    </>
  );
}
