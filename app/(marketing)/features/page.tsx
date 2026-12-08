import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { features } from "@/lib/content/features";
import { PageHero } from "@/components/page/page-hero";
import { TiltCard } from "@/components/motion/tilt-card";
import { FeatureIcon } from "@/components/sections/feature-icon";
import { FinalCTA } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { graph, softwareApp, webPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = pageMetadata({
  title: "AI Visibility Platform Features: Track, Compete, Win",
  description: "Track your brand across 6 AI engines, see who AI recommends instead, and publish content AI quotes. Explore AISEO features and book a free review.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <JsonLd data={graph(webPage("CollectionPage", "Features", "/features"), softwareApp({ name: `${siteConfig.name} AI Visibility Platform`, description: siteConfig.definition, path: "/features" }))} />
      <PageHero
        crumbs={[{ name: "Features", path: "/features" }]}
        eyebrow="Product"
        title={<>Everything you need to <span className="text-gradient">get recommended by AI</span></>}
        answer="AISEO tracks how six AI engines talk about your business, shows you who they recommend instead, and fixes the content, reviews and citations they rely on, with plain-English reporting every month."
      />
      <section className="section pt-0">
        <ul className="container-site grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <li key={f.slug} data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
              <TiltCard className="h-full rounded-[20px] border border-border bg-card shadow-e1">
                <Link href={`/features/${f.slug}`} className="relative flex h-full flex-col p-6">
                  <span className="grid size-12 place-items-center rounded-[14px] bg-primary-soft text-primary"><FeatureIcon name={f.icon} className="size-6" /></span>
                  <h2 className="mt-5 font-display text-xl font-semibold text-ink">{f.title}</h2>
                  <p className="mt-2 text-text">{f.short}</p>
                  <p className="mt-4 font-display text-2xl font-bold text-ink">{f.stat.value} <span className="font-sans text-sm font-normal text-muted">{f.stat.label}</span></p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-primary">Explore {f.title} <ArrowRight className="size-4 transition-transform group-hover/tilt:translate-x-1" /></span>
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
