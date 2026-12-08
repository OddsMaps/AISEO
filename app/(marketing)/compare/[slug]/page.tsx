import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { comparisons, getComparison } from "@/lib/content/compare";
import { PageHero } from "@/components/page/page-hero";
import { CTABand } from "@/components/page/cta-band";
import { RelatedLinks } from "@/components/page/related-links";
import { JsonLd } from "@/components/seo/json-ld";
import { article, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getComparison((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: c.description, path: `/compare/${c.slug}` });
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getComparison((await params).slug);
  if (!c) notFound();
  const path = `/compare/${c.slug}`;
  return (
    <>
      <JsonLd data={graph(article({ headline: c.title, description: c.description, path, datePublished: "2026-11-01", dateModified: "2026-12-01" }))} />
      <PageHero crumbs={[{ name: "Compare", path }, { name: c.title, path }].slice(1)} eyebrow="Comparison" title={c.title} answer={c.answer} updated="2026-12-01" />
      <div className="container-site max-w-4xl pb-16">
        <div className="overflow-x-auto rounded-[20px] border border-border bg-card shadow-e2">
          <table className="w-full min-w-[560px] text-[15px]">
            <caption className="sr-only">{c.title}</caption>
            <thead className="bg-surface"><tr>{c.head.map((h, i) => <th key={i} scope="col" className="px-5 py-4 text-left font-semibold text-ink">{h}</th>)}</tr></thead>
            <tbody>{c.rows.map((r) => <tr key={r[0]} className="border-t border-border">{r.map((cell, j) => j === 0 ? <th key={j} scope="row" className="px-5 py-4 text-left font-medium text-ink">{cell}</th> : <td key={j} className="px-5 py-4 text-text">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <h2 className="h3 mt-12 mb-3">The verdict</h2>
        <p className="text-lg text-text">{c.verdict}</p>
        <CTABand source={`compare-${c.slug}`} />
      </div>
      <RelatedLinks links={comparisons.filter((x) => x.slug !== c.slug).map((x) => ({ title: x.title, href: `/compare/${x.slug}`, description: x.description })).concat([{ title: "AI SEO vs traditional SEO", href: "/guides/ai-seo-vs-traditional-seo", description: "How optimizing for AI answers differs from ranking in Google." }])} />
    </>
  );
}
