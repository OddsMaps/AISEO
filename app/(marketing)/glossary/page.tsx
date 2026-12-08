import type { Metadata } from "next";
import Link from "next/link";
import { glossary } from "@/lib/content/glossary";
import { PageHero } from "@/components/page/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { definedTerm } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "AI Search Glossary: GEO, AEO, AI Overviews and More", description: "Plain-English definitions of AI search terms: GEO, AEO, AI Overviews, LLM, entity, citation, share of AI voice and llms.txt.", path: "/glossary" });

export default function GlossaryPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "DefinedTermSet", name: "AISEO AI Search Glossary", hasDefinedTerm: glossary.map((t) => definedTerm(t.term, t.definition, `/glossary/${t.slug}`)) }} />
      <PageHero crumbs={[{ name: "Glossary", path: "/glossary" }]} eyebrow="Glossary" title="AI search glossary" answer="Plain-English definitions of the terms you'll hear in AI search and generative engine optimization." />
      <section className="section pt-0">
        <dl className="container-site grid max-w-4xl gap-4 sm:grid-cols-2">
          {glossary.map((t) => (
            <div key={t.slug} className="rounded-[20px] border border-border bg-card p-5 shadow-e1">
              <dt><Link href={`/glossary/${t.slug}`} className="font-display text-lg font-semibold text-ink hover:text-primary">{t.term}</Link></dt>
              <dd className="mt-2 text-sm text-text">{t.definition}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
