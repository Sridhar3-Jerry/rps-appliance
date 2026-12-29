import type { Metadata } from "next";
import { AboutPageSection } from "@/components/sections/AboutPageSection";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { ServiceVideosSection } from "@/components/sections/ServiceVideosSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, getSiteUrl } from "@/lib/seo";
import { en } from "@/locales/en";

export const metadata: Metadata = buildPageMetadata({
  title: en.meta.about.title,
  description: en.meta.about.description,
  path: "/about",
  ogImage: "/images/about-team.jpg",
  ogImageAlt: en.aboutPage.hero.imageAlt,
  keywords: [
    "about RPS Appliances",
    "appliance technicians Salem",
    "Linemedu AC service team",
    "reliable appliance repair Salem",
  ],
});

const siteUrl = getSiteUrl();

const aboutBreadcrumb = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
]);

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: en.meta.about.title,
  description: en.meta.about.description,
  url: `${siteUrl}/about`,
  mainEntity: {
    "@id": `${siteUrl}/#localbusiness`,
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutBreadcrumb} />
      <JsonLd data={aboutPageSchema} />
      <AboutPageSection />
      <ServiceVideosSection variant="compact" surface="subtle" />
      <WhyChooseSection />
      <BrandsSection />
      <ContactCtaSection />
    </>
  );
}
