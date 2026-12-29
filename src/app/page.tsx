import type { Metadata } from "next";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { GoogleReviewsSection } from "@/components/sections/GoogleReviewsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSelectorSection } from "@/components/sections/ProblemSelectorSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServiceCardsSection } from "@/components/sections/ServiceCardsSection";
import { ServiceVideosSection } from "@/components/sections/ServiceVideosSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { getGoogleReviews } from "@/lib/google-reviews";
import { buildPageMetadata } from "@/lib/seo";
import { en } from "@/locales/en";

export const metadata: Metadata = buildPageMetadata({
  title: en.meta.home.title,
  description: en.meta.home.description,
  path: "/",
});

export default async function HomePage() {
  const googleReviews = await getGoogleReviews();

  return (
    <>
      <HeroSection googleReviews={googleReviews} />
      <ServiceCardsSection />
      <ProblemSelectorSection />
      <WhyChooseSection />
      <ProcessSection />
      <ServiceVideosSection />
      <GoogleReviewsSection data={googleReviews} />
      <BrandsSection />
      <FaqSection />
      <ContactCtaSection />
    </>
  );
}
