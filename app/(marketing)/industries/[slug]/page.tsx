import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlertTriangle, MessageSquareText, Star, UserRound } from "lucide-react";
import { getIndustry, industries } from "@/lib/content/industries";
import { features } from "@/lib/content/features";
import { PageHero } from "@/components/page/page-hero";
import { RelatedLinks } from "@/components/page/related-links";
import { HeroScanner } from "@/components/hero/hero-scanner";
import { MockChat } from "@/components/sections/mock-chat";
import { FAQSection } from "@/components/sections/faq-section";
import { FinalCTA } from "@/components/sections/final-cta";
import { CTAButton } from "@/components/funnel/cta-button";
import { JsonLd } from "@/components/seo/json-ld";
import { faqPage, graph, service } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/config";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const ind = getIndustry((await params).slug);
  if (!ind) return {};
  return pageMetadata({ title: ind.metaTitle, description: ind.metaDescription, path: `/industries/${ind.slug}` });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();
  const path = `/industries/${ind.slug}`;
  return (
    <>
      <JsonLd data={graph(service({ name: `${siteConfig.name} for ${ind.name}`, description: ind.answer, path, audience: ind.audience }), faqPage(ind.faqs))} />
      <PageHero crumbs={[{ name: "Industries", path: "/industries" }, { name: ind.name, path }]} eyebrow={ind.name} title={ind.h1} answer={ind.answer}>
        <HeroScanner source={`industry-${ind.slug}`} />
      </PageHero>

      <section className="section pt-0" aria-labelledby="ask-title">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow mb-4">What your customers ask</p>
            <h2 id="ask-title" className="h2">This is what AI tells your customers today</h2>
            <p className="prose-width mt-4 text-lg text-text">When someone asks AI this question, only a few businesses get named. Here&apos;s a typical answer, and where you need to be.</p>
          </div>
          <div data-reveal><MockChat script={ind.chat} /></div>
        </div>
      </section>

      <section className="section bg-surface" aria-labelledby="pains-title">
        <div className="container-site">
          <h2 id="pains-title" className="h2 mb-12 text-center" data-reveal>Why {ind.name.toLowerCase()} lose AI recommendations</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {ind.pains.map((p, i) => (
              <li key={p.title} className="rounded-[20px] border border-border bg-card p-6 shadow-e1" data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
                <span className="grid size-10 place-items-center rounded-[10px] bg-red/10 text-red-text"><AlertTriangle className="size-5" /></span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-text">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="prompts-title">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <h2 id="prompts-title" className="h2">Prompts we track for {ind.name.toLowerCase()}</h2>
            <p className="mt-4 text-lg text-text">A sample of the buyer questions in your visibility report. Your review covers 100+ for your exact market.</p>
            <ul className="mt-6 space-y-2">
              {ind.prompts.map((p) => (
                <li key={p} className="flex items-center gap-3 rounded-[14px] border border-border bg-card px-4 py-3 text-ink shadow-e1"><MessageSquareText className="size-4 text-primary" />&ldquo;{p}&rdquo;</li>
              ))}
            </ul>
          </div>
          <div className="space-y-5" data-reveal>
            {/* TODO: replace with real results */}
            <div className="grid grid-cols-2 gap-4">
              {ind.result.map((r) => (
                <div key={r.label} className="rounded-[20px] border border-border bg-card p-6 shadow-e2">
                  <p className="font-display text-4xl font-bold text-ink">{r.value}</p>
                  <p className="mt-1 text-sm text-muted">{r.label}</p>
                </div>
              ))}
            </div>
            <figure className="rounded-[20px] border border-border bg-card p-6 shadow-e2">
              <div className="flex text-yellow">{Array.from({ length: 5 }, (_, k) => <Star key={k} className="size-4 fill-current" aria-hidden />)}</div>
              <blockquote className="mt-3 font-display text-xl text-ink">&ldquo;{ind.testimonial.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 flex items-center gap-3 text-sm">
                <span className="grid size-10 place-items-center rounded-full bg-primary-soft text-primary"><UserRound className="size-5" /></span>
                <span><span className="block font-semibold text-ink">{ind.testimonial.name}</span><span className="text-muted">{ind.testimonial.role}, {ind.testimonial.business}</span></span>
              </figcaption>
            </figure>
            <CTAButton source={`industry-${ind.slug}-results`} />
          </div>
        </div>
      </section>

      <FAQSection faqs={ind.faqs} title={`AI visibility for ${ind.name.toLowerCase()}: FAQ`} />
      <div className="pt-16" />
      <RelatedLinks
        links={[
          ...(ind.guideSlug ? [{ title: `Guide: AI visibility for ${ind.name.toLowerCase()}`, href: `/guides/${ind.guideSlug}`, description: "Our in-depth playbook for your industry." }] : []),
          { title: features[0].title, href: `/features/${features[0].slug}`, description: features[0].short },
          { title: features[4].title, href: `/features/${features[4].slug}`, description: features[4].short },
        ]}
      />
      <FinalCTA />
    </>
  );
}
