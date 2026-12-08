import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, XCircle } from "lucide-react";
import { features, getFeature } from "@/lib/content/features";
import { industries } from "@/lib/content/industries";
import { PageHero } from "@/components/page/page-hero";
import { FeatureVisual } from "@/components/page/feature-visual";
import { RelatedLinks } from "@/components/page/related-links";
import { CTAButton } from "@/components/funnel/cta-button";
import { FAQSection } from "@/components/sections/faq-section";
import { FinalCTA } from "@/components/sections/final-cta";
import { FeatureIcon } from "@/components/sections/feature-icon";
import { JsonLd } from "@/components/seo/json-ld";
import { faqPage, graph, service } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const f = getFeature((await params).slug);
  if (!f) return {};
  return pageMetadata({ title: f.metaTitle, description: f.metaDescription, path: `/features/${f.slug}` });
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const f = getFeature((await params).slug);
  if (!f) notFound();
  const path = `/features/${f.slug}`;
  const others = features.filter((x) => x.slug !== f.slug).slice(0, 2);
  return (
    <>
      <JsonLd data={graph(service({ name: f.title, description: f.answer, path }), faqPage(f.faqs))} />
      <PageHero crumbs={[{ name: "Features", path: "/features" }, { name: f.title, path }]} eyebrow={f.title} title={f.h1} answer={f.answer}>
        <CTAButton source={`feature-${f.slug}-hero`} magnetic />
        <div className="mt-14 w-full flex justify-center"><FeatureVisual /></div>
      </PageHero>

      <section className="section pt-0" aria-labelledby="ps-title">
        <div className="container-site">
          <h2 id="ps-title" className="sr-only">The problem and how we solve it</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[20px] border border-border bg-card p-6 shadow-e1" data-reveal>
              <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-red-text"><XCircle className="size-4" /> The problem</p>
              <p className="text-lg text-ink">{f.problem}</p>
            </div>
            <div className="gradient-border rounded-[20px] bg-card p-6 shadow-e2" data-reveal style={{ "--reveal-i": 1 } as React.CSSProperties}>
              <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-green-text"><CheckCircle2 className="size-4" /> How {f.title} fixes it</p>
              <p className="text-lg text-ink">{f.solution}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface" aria-labelledby="benefits-title">
        <div className="container-site">
          <h2 id="benefits-title" className="h2 mb-12 text-center" data-reveal>What you get with {f.title}</h2>
          <div className="space-y-14">
            {f.benefits.map((b, i) => (
              <div key={b.title} className={`grid items-center gap-8 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`} data-reveal>
                <div>
                  <h3 className="h3">{b.title}</h3>
                  <p className="prose-width mt-3 text-lg text-text">{b.body}</p>
                </div>
                <div aria-hidden className="relative grid aspect-[16/9] place-items-center overflow-hidden rounded-[20px] border border-border bg-card shadow-e2">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,var(--primary-soft),transparent_60%)]" />
                  <span className="relative grid size-20 place-items-center rounded-[22px] bg-card text-primary shadow-e3"><FeatureIcon name={f.icon} className="size-9" /></span>
                  <span className="absolute bottom-5 left-5 right-5 h-2 rounded-full bg-surface"><span className="grow-x block h-full rounded-full bg-[image:var(--gradient)]" style={{ width: `${55 + i * 12}%` }} /></span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 rounded-[24px] border border-border bg-card p-8 text-center shadow-e2" data-reveal>
            {/* TODO: replace with a real client stat */}
            <p className="font-display text-5xl font-bold text-ink">{f.stat.value}</p>
            <p className="mt-2 text-text">{f.stat.label}</p>
            <div className="mt-6"><CTAButton source={`feature-${f.slug}-stat`} /></div>
          </div>
        </div>
      </section>

      <FAQSection faqs={f.faqs} title={`${f.title} FAQ`} />
      <div className="pt-16" />
      <RelatedLinks
        links={[
          ...others.map((o) => ({ title: o.title, href: `/features/${o.slug}`, description: o.short })),
          { title: `AI visibility for ${industries[2].name.toLowerCase()}`, href: `/industries/${industries[2].slug}`, description: industries[2].short },
        ]}
      />
      <FinalCTA />
    </>
  );
}
