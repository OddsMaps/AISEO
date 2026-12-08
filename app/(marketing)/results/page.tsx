import type { Metadata } from "next";
import { caseStudies } from "@/lib/content/case-studies";
import { PageHero } from "@/components/page/page-hero";
import { FinalCTA } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { graph, webPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { ResultsGrid } from "./results-grid";

export const metadata: Metadata = pageMetadata({
  title: "AI Visibility Case Studies and Client Results",
  description: "See how dealerships, medspas and dental practices got recommended by ChatGPT and Google AI. Case studies with real numbers. Book your free review.",
  path: "/results",
});

export default function ResultsPage() {
  return (
    <>
      <JsonLd data={graph(webPage("CollectionPage", "Results", "/results"))} />
      <PageHero crumbs={[{ name: "Results", path: "/results" }]} eyebrow="Results" title={<>Businesses that AI <span className="text-gradient">now recommends</span></>} answer="Case studies showing how businesses went from invisible to recommended in AI search. (Illustrative placeholders until real client stories are approved.)" />
      <section className="section pt-0"><div className="container-site"><ResultsGrid items={caseStudies} /></div></section>
      <FinalCTA />
    </>
  );
}
