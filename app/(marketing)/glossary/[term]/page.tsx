import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getTerm, glossary } from "@/lib/content/glossary";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { CTABand } from "@/components/page/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { definedTerm, faqPage, graph } from "@/lib/schema";
import { SourceList } from "@/components/page/article";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return glossary.map((t) => ({ term: t.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ term: string }> }): Promise<Metadata> {
  const t = getTerm((await params).term);
  if (!t) return {};
  return pageMetadata({ title: t.seoTitle ?? `What is ${t.term}? Definition and Examples`, description: t.definition.length <= 160 ? t.definition : `${t.definition.slice(0, 156).replace(/\s+\S*$/, "")}...`, path: `/glossary/${t.slug}` });
}

export default async function TermPage({ params }: { params: Promise<{ term: string }> }) {
  const t = getTerm((await params).term);
  if (!t) notFound();
  return (
    <div className="container-site max-w-3xl pb-16 pt-28 md:pt-32">
      <JsonLd data={graph(definedTerm(t.term, t.definition, `/glossary/${t.slug}`), faqPage(t.faqs))} />
      <Breadcrumbs items={[{ name: "Glossary", path: "/glossary" }, { name: t.term, path: `/glossary/${t.slug}` }]} />
      <h1 className="h2">What is {t.term}?</h1>
      <p className="mt-6 border-l-4 border-primary pl-4 text-xl text-ink">{t.definition}</p>
      <p className="mt-4 text-lg text-text">{t.detail}</p>
      <h2 className="h3 mt-10 mb-3">Why {t.term.replace(/ \(.*\)$/, "")} matters for your business</h2>
      <p className="text-lg text-text">{t.whyItMatters}</p>
      <h2 className="h3 mt-10 mb-3">How to put it to work</h2>
      <ol className="list-decimal space-y-2 pl-5 text-lg text-text">{t.howTo.map((h) => <li key={h}>{h}</li>)}</ol>
      <h2 className="h3 mt-10 mb-3">Example</h2>
      <p className="rounded-[16px] border border-border bg-surface p-5 text-lg text-text">{t.example}</p>
      <h2 className="h3 mt-10 mb-3">Common questions</h2>
      <div className="space-y-5">{t.faqs.map((f) => <div key={f.q}><h3 className="font-display text-lg font-semibold text-ink">{f.q}</h3><p className="mt-1 text-text">{f.a}</p></div>)}</div>
      <h2 className="h3 mt-10 mb-3">Related terms</h2>
      <ul className="flex flex-wrap gap-2">{t.related.map((r) => { const x = getTerm(r); return x ? <li key={r}><Link href={`/glossary/${r}`} className="inline-block rounded-full border border-border bg-card px-3 py-1 text-sm text-ink hover:border-primary">{x.term}</Link></li> : null; })}</ul>
      <p className="mt-8 text-text">Learn more in <Link href="/ai-search-visibility" className="font-medium text-primary hover:underline">the complete guide to AI search visibility</Link>.</p>
      <SourceList sources={t.sources} />
      <CTABand source={`glossary-${t.slug}`} />
    </div>
  );
}
