import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Quote } from "lucide-react";
import { caseStudies, getCaseStudy } from "@/lib/content/case-studies";
import { PageHero } from "@/components/page/page-hero";
import { CTABand } from "@/components/page/cta-band";
import { RelatedLinks } from "@/components/page/related-links";
import { LineChart } from "@/components/dashboard/charts";
import { JsonLd } from "@/components/seo/json-ld";
import { article, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: c.summary + " Read the full AI visibility case study.", path: `/results/${c.slug}`, type: "article" });
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  const path = `/results/${c.slug}`;
  const labels = c.scoreSeries.map((_, i) => `M${i + 1}`);
  return (
    <>
      <JsonLd data={graph(article({ headline: c.title, description: c.summary, path, datePublished: c.date, dateModified: c.date, about: c.industry }))} />
      <PageHero crumbs={[{ name: "Results", path: "/results" }, { name: c.client, path }]} eyebrow={`${c.industry} case study`} title={c.title} answer={c.summary} />
      <div className="container-site max-w-4xl pb-16">
        <dl className="grid gap-4 sm:grid-cols-3" data-reveal>
          {c.results.map((r) => (
            <div key={r.label} className="rounded-[20px] border border-border bg-card p-6 text-center shadow-e2">
              <dd className="font-display text-4xl font-bold text-ink">{r.value}</dd>
              <dt className="mt-1 text-sm text-muted">{r.label}</dt>
            </div>
          ))}
        </dl>
        <section className="mt-16" aria-labelledby="challenge"><h2 id="challenge" className="h3 mb-3">The challenge</h2><p className="text-lg text-text">{c.challenge}</p></section>
        <section className="mt-12" aria-labelledby="approach">
          <h2 id="approach" className="h3 mb-4">Our approach</h2>
          <ol className="space-y-3">{c.approach.map((a, i) => <li key={a} className="flex gap-3 text-text"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-on-primary">{i + 1}</span>{a}</li>)}</ol>
        </section>
        <section className="mt-12" aria-labelledby="results-h" data-reveal>
          <h2 id="results-h" className="h3 mb-4">The results</h2>
          <div className="rounded-[20px] border border-border bg-card p-5 shadow-e2">
            <p className="mb-2 text-sm font-medium text-muted">AI Visibility Score by month</p>
            <LineChart series={[{ name: "Score", color: "var(--primary)", data: c.scoreSeries.map((v) => (v / 100) * 50) }]} labels={labels} />
          </div>
          <ul className="mt-4 space-y-2">{c.results.map((r) => <li key={r.label} className="flex items-center gap-2 text-text"><CheckCircle2 className="size-5 text-green-text" />{r.value} {r.label}</li>)}</ul>
        </section>
        <figure className="mt-12 rounded-[24px] border border-border bg-primary-soft/60 p-8">
          <Quote className="size-8 text-primary" />
          <blockquote className="mt-3 font-display text-2xl text-ink">&ldquo;{c.quote.text}&rdquo;</blockquote>
          <figcaption className="mt-4 text-sm text-muted">{c.quote.name}, {c.quote.role}</figcaption>
        </figure>
        <CTABand source={`case-${c.slug}`} />
      </div>
      <RelatedLinks title="More results" links={caseStudies.filter((x) => x.slug !== c.slug).map((x) => ({ title: x.title, href: `/results/${x.slug}`, description: x.summary }))} />
    </>
  );
}
