import { ServiceGallery } from "@/components/sections/ServiceGallery";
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
import { STATIC_TESTIMONIALS } from "@/config/testimonials";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { getGoogleReviews } from "@/lib/google-reviews";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";
import { en } from "@/locales/en";

export const metadata: Metadata = buildPageMetadata({
  title: en.meta.home.title,
  description: en.meta.home.description,
  path: "/",
  ogImage: "/images/hero-technician.jpg",
  ogImageAlt: en.home.hero.imageAlt,
  keywords: [
    "AC Service Salem",
    "refrigerator repair Salem",
    "washing machine repair Salem",
    "24x7 home appliance service Salem",
  ],
});

const faqSchema = buildFaqSchema(en.home.faq.items);

export default async function HomePage() {
  const googleReviews = await getGoogleReviews();
  const hasGoogleReviews = Boolean(
    googleReviews && googleReviews.totalReviewCount > 0
  );

  return (
    <>
      <link rel="preload" as="image" href="/images/ac-service-salem.jpg" fetchPriority="high" />
      <JsonLd data={faqSchema} />
      <HeroSection googleReviews={googleReviews} />
      <ServiceCardsSection />
      <ServiceGallery />
      <ProblemSelectorSection />
      <WhyChooseSection />
      <ProcessSection />
      <ServiceVideosSection />
      {hasGoogleReviews ? (
        <GoogleReviewsSection data={googleReviews} />
      ) : (
        STATIC_TESTIMONIALS.length > 0 && <TestimonialsSection />
      )}
      <BrandsSection />
      <FaqSection />
      <ContactCtaSection />
    </>
  );
}
