import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { TrustStrip } from "@/components/sections/trust-strip";
import { TheShift } from "@/components/sections/the-shift";
import { CostSection } from "@/components/sections/cost-section";
import { ShowcaseSection } from "@/components/sections/showcase-section";
import { HowSection } from "@/components/sections/how-section";
import { FeatureBento } from "@/components/sections/feature-bento";
import { IndustriesSection } from "@/components/sections/industries-section";
import { ResultsSection } from "@/components/sections/results-section";
import { EngagementSection } from "@/components/sections/engagement-section";
import { ComparisonSection } from "@/components/sections/comparison-section";
import { FAQSection } from "@/components/sections/faq-section";
import { FinalCTA } from "@/components/sections/final-cta";
import { ExitIntent } from "@/components/funnel/exit-intent";
import { JsonLd } from "@/components/seo/json-ld";
import { homeFaqs } from "@/lib/content/faqs";
import { faqPage, graph, organization, service, website } from "@/lib/schema";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Get Recommended by ChatGPT & AI Search",
  absoluteTitle: `AI Search Visibility: Get Recommended by ChatGPT | ${siteConfig.name}`,
  description: "See what ChatGPT, Gemini and Google AI say about your business, then get recommended. Free AI visibility review for any business, from dealerships to medspas.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph(
          organization(),
          website(),
          service({ name: `${siteConfig.name} AI Search Visibility`, description: siteConfig.definition, path: "/", audience: "Businesses of every size and industry" }),
          faqPage(homeFaqs),
        )}
      />
      <div className="stage">
        <Hero />
        <TrustStrip />
      </div>
      <TheShift />
      <CostSection />
      <div className="panel-wrap">
        <ShowcaseSection />
      </div>
      <HowSection />
      <FeatureBento />
      <IndustriesSection />
      <ResultsSection />
      <EngagementSection />
      <ComparisonSection />
      <FAQSection faqs={homeFaqs} />
      <div className="panel-wrap">
        <FinalCTA />
      </div>
      <ExitIntent />
    </>
  );
}
