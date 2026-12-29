import type { Metadata } from "next";
import { ContactPageSection } from "@/components/sections/ContactPageSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, getSiteUrl } from "@/lib/seo";
import { en } from "@/locales/en";

export const metadata: Metadata = buildPageMetadata({
  title: en.meta.contact.title,
  description: en.meta.contact.description,
  path: "/contact",
  ogImage: "/images/hero-contact.jpg",
  ogImageAlt: en.contactPage.hero.imageAlt,
  keywords: [
    "contact RPS Appliances Salem",
    "book AC service Salem",
    "book fridge repair Salem",
    "book washing machine repair Salem",
    "24x7 appliance service phone Salem",
  ],
});

const siteUrl = getSiteUrl();

const contactBreadcrumb = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact" },
]);

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: en.meta.contact.title,
  description: en.meta.contact.description,
  url: `${siteUrl}/contact`,
  mainEntity: {
    "@id": `${siteUrl}/#localbusiness`,
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactBreadcrumb} />
      <JsonLd data={contactPageSchema} />
      <ContactPageSection />
    </>
  );
}
