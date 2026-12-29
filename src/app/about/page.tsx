import type { Metadata } from "next";
import { AboutPageSection } from "@/components/sections/AboutPageSection";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { ServiceVideosSection } from "@/components/sections/ServiceVideosSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { buildPageMetadata } from "@/lib/seo";
import { en } from "@/locales/en";

export const metadata: Metadata = buildPageMetadata({
  title: en.meta.about.title,
  description: en.meta.about.description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutPageSection />
      <ServiceVideosSection variant="compact" surface="subtle" />
      <WhyChooseSection />
      <BrandsSection />
      <ContactCtaSection />
    </>
  );
}
