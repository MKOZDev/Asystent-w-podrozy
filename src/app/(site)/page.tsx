import { JsonLd } from "@/components/seo/json-ld";
import { ComparisonTable } from "@/components/site/comparison-table";
import { FinalCta } from "@/components/site/final-cta";
import { Hero } from "@/components/site/hero";
import { HomeFaq } from "@/components/site/home-faq";
import { OrderSection } from "@/components/site/order-section";
import { PricingSection } from "@/components/site/pricing-section";
import { ProcessSteps } from "@/components/site/process-steps";
import { ReviewCards } from "@/components/site/review-cards";
import { SamplePlan } from "@/components/site/sample-plan";
import { TripTypes } from "@/components/site/trip-types";
import { homeFaq, homeMeta } from "@/content/home";
import { reviews } from "@/content/reviews";
import { faqJsonLd, serviceJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { siteFeatures } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: homeMeta.title,
  description: homeMeta.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          websiteJsonLd(),
          serviceJsonLd({
            name: "Indywidualny plan podróży",
            description: homeMeta.description,
            path: "/",
          }),
          faqJsonLd(homeFaq),
        ]}
      />
      <Hero />
      <ProcessSteps />
      <TripTypes />
      <PricingSection />
      <OrderSection />
      <SamplePlan />
      <ComparisonTable />
      {siteFeatures.reviewsEnabled ? <ReviewCards reviews={reviews} /> : null}
      <HomeFaq />
      <FinalCta />
    </>
  );
}
