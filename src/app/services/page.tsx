import type { Metadata } from "next";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { ProblemSelectorSection } from "@/components/sections/ProblemSelectorSection";
import { ServicesDetailSection } from "@/components/sections/ServicesDetailSection";
import { buildPageMetadata } from "@/lib/seo";
import { en } from "@/locales/en";

export const metadata: Metadata = buildPageMetadata({
  title: en.meta.services.title,
  description: en.meta.services.description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesDetailSection />
      <ProblemSelectorSection />
      <ContactCtaSection />
    </>
  );
}
