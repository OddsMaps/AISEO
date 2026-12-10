import type { Metadata } from "next";
import Link from "next/link";
import { pillar } from "@/lib/content/pillar";
import { guides } from "@/lib/content/guides";
import { authorSchema, getAuthor } from "@/lib/content/authors";
import { sourcesBySlug } from "@/lib/content/sources";
import { GuideLayout } from "@/components/page/guide-layout";
import { JsonLd } from "@/components/seo/json-ld";
import { article, graph, howTo } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const path = "/ai-search-visibility";
export const metadata: Metadata = pageMetadata({ title: "AI Search Visibility (GEO): The Complete Guide", description: "What AI search visibility is, how ChatGPT and Google AI pick which businesses to recommend, and a step-by-step plan to get recommended.", path, type: "article" });

export default function PillarPage() {
  const author = getAuthor(pillar.author)!;
  const steps = pillar.sections.find((s) => s.ordered)!;
  return (
    <>
      <JsonLd data={graph(article({ headline: pillar.title, description: pillar.description, path, datePublished: "2026-11-01", dateModified: pillar.updated, author: authorSchema(author), citations: sourcesBySlug["ai-search-visibility"] }), howTo(steps.h2, steps.list!.map((l, i) => ({ name: `Step ${i + 1}`, text: l }))))} />
      <GuideLayout crumbs={[{ name: "AI Search Guide", path }]} title={pillar.title} description={pillar.description} updated={pillar.updated} authorSlug={pillar.author} tldr={pillar.tldr} sections={pillar.sections} sources={sourcesBySlug["ai-search-visibility"]} ctaSource="pillar"
        aside={
          <nav aria-label="Guides" className="rounded-[20px] border border-border bg-card p-5 shadow-e1">
            <p className="mb-3 text-sm font-semibold text-ink">In-depth guides</p>
            <ul className="space-y-2 text-sm">{guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`} className="link-underline text-muted hover:text-ink">{g.title}</Link></li>)}</ul>
          </nav>
        }>
        <section aria-labelledby="all-guides" className="mt-12">
          <h2 id="all-guides" className="h3 mb-4">Go deeper: every guide in this series</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}><Link href={`/guides/${g.slug}`} className="block h-full rounded-[16px] border border-border bg-card p-4 shadow-e1 transition-shadow hover:shadow-e2"><span className="font-medium text-ink">{g.title}</span><span className="mt-1 block text-sm text-muted">{g.description}</span></Link></li>
            ))}
          </ul>
        </section>
      </GuideLayout>
    </>
  );
}
