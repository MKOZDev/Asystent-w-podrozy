import type { Metadata } from "next";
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
import { homeMeta } from "@/content/home";

export const metadata: Metadata = {
  title: { absolute: homeMeta.title },
  description: homeMeta.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProcessSteps />
      <TripTypes />
      <PricingSection />
      <OrderSection />
      <SamplePlan />
      <ComparisonTable />
      <ReviewCards />
      <HomeFaq />
      <FinalCta />
    </>
  );
}
