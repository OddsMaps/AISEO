import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getGuide, guides } from "@/lib/content/guides";
import { authorSchema, getAuthor } from "@/lib/content/authors";
import { sourcesBySlug } from "@/lib/content/sources";
import { GuideLayout } from "@/components/page/guide-layout";
import { RelatedLinks } from "@/components/page/related-links";
import { JsonLd } from "@/components/seo/json-ld";
import { article, graph, howTo } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return { ...pageMetadata({ title: g.title, description: g.description, path: `/guides/${g.slug}`, type: "article" }), alternates: { canonical: `/guides/${g.slug}`, types: { "text/markdown": `/guides/${g.slug}.md` } } };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const author = getAuthor(g.author)!;
  const steps = g.sections.find((s) => s.ordered && s.list);
  const related = g.related.map(getGuide).filter(Boolean) as typeof guides;
  return (
    <>
      <JsonLd data={graph(article({ headline: g.title, description: g.description, path, datePublished: "2026-11-01", dateModified: g.updated, author: authorSchema(author), citations: sourcesBySlug[g.slug] }), ...(steps ? [howTo(steps.h2, steps.list!.map((l, i) => ({ name: `Step ${i + 1}`, text: l })))] : []))} />
      <GuideLayout crumbs={[{ name: "AI Search Guide", path: "/ai-search-visibility" }, { name: g.title, path }]} title={g.title} description={g.description} updated={g.updated} authorSlug={g.author} tldr={g.tldr} sections={g.sections} sources={sourcesBySlug[g.slug]} ctaSource={`guide-${g.slug}`}>
        <p className="mt-10 text-text">Part of <Link href="/ai-search-visibility" className="font-medium text-primary underline-offset-2 hover:underline">the complete guide to AI search visibility</Link>.</p>
      </GuideLayout>
      <RelatedLinks title="Related guides" links={related.map((r) => ({ title: r.title, href: `/guides/${r.slug}`, description: r.description }))} />
    </>
  );
}
