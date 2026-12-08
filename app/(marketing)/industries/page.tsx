import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/lib/content/industries";
import { PageHero } from "@/components/page/page-hero";
import { TiltCard } from "@/components/motion/tilt-card";
import { FinalCTA } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { graph, webPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Search Visibility by Industry: Auto, Medspa, Dental",
  description: "Industry-specific AI visibility for car dealerships, dealer groups, medspas, plastic surgeons, dentists and home services. Get your free AI visibility review.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={graph(webPage("CollectionPage", "Industries", "/industries"))} />
      <PageHero crumbs={[{ name: "Industries", path: "/industries" }]} eyebrow="Industries" title={<>AI visibility built for <span className="text-gradient">your industry</span></>} answer="We specialize in industries where trust wins the sale. Each strategy starts from the real questions your customers ask AI, in your market." />
      <section className="section pt-0">
        <ul className="container-site grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li key={ind.slug} data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
              <TiltCard className="h-full rounded-[20px] border border-border bg-card shadow-e1">
                <Link href={`/industries/${ind.slug}`} className="relative flex h-full flex-col p-6">
                  <h2 className="font-display text-xl font-semibold text-ink">{ind.name}</h2>
                  <p className="mt-2 text-text">{ind.short}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">{ind.prompts.slice(0, 2).map((p) => <li key={p} className="rounded-full bg-surface px-3 py-1 text-xs text-text">&ldquo;{p}&rdquo;</li>)}</ul>
                  <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-primary">AI visibility for {ind.name.toLowerCase()} <ArrowRight className="size-4" /></span>
                </Link>
              </TiltCard>
            </li>
          ))}
        </ul>
      </section>
      <FinalCTA />
    </>
  );
}
