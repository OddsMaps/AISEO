import type { Metadata } from "next";
import Link from "next/link";
import { Glyph } from "@/components/ui/glyph";
import { UserRound } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { FinalCTA } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { authors } from "@/lib/content/authors";
import { siteConfig } from "@/lib/config";
import { graph, ORG_ID, organization, webPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About ROAR: The AI Search Visibility Company",
  description: "ROAR helps businesses of every kind get recommended by ChatGPT, Gemini, Perplexity and Google AI. Meet the team and our mission.",
  path: "/about",
});

const VALUES = [
  { glyph: "scan" as const, title: "Radical clarity", body: "Every client sees exactly what AI says about them, prompt by prompt." },
  { glyph: "chart" as const, title: "Honest promises", body: "We never guarantee rankings. We show progress you can verify." },
  { glyph: "radar" as const, title: "Deep playbooks, any industry", body: "We learn how your customers ask AI, then build for exactly that." },
  { glyph: "road" as const, title: "Built for what's next", body: "AI search changes monthly. So do our playbooks." },
];

// TODO: press mentions. Leave empty until there are real ones; the block hides itself.
const PRESS: string[] = [];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph({ ...webPage("AboutPage", `About ${siteConfig.name}`, "/about"), about: { "@id": ORG_ID }, mainEntity: { "@id": ORG_ID } }, organization())} />
      <PageHero crumbs={[{ name: "About", path: "/about" }]} eyebrow="About us" title={<>We help businesses get <span className="text-gradient">recommended by AI</span></>} answer={siteConfig.definition} />
      <section className="section pt-0">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <h2 className="h2">Our mission</h2>
            <p className="mt-4 text-lg text-text">Customers no longer scroll through ten blue links. They ask an AI assistant who to trust, and get two or three names. We exist so that great local businesses are among them.</p>
          </div>
          <div data-reveal>
            <h2 className="h2">Our story</h2>
            <p className="mt-4 text-lg text-text">ROAR started in New York with one observation: customers had begun asking ChatGPT and Google AI who to trust, and the businesses AI named were not always the best ones. They were the ones AI could understand and verify.</p>
            <p className="mt-4 text-lg text-text">So we built a way to measure what AI actually says about a business, prompt by prompt and engine by engine, and a playbook to fix the signals behind it: clear entity data, reviews on the sources AI reads, answer-first pages and mentions on trusted sites.</p>
          </div>
        </div>
      </section>
      <section className="section bg-surface" aria-labelledby="team">
        <div className="container-site">
          <h2 id="team" className="h2 mb-10 text-center" data-reveal>The team</h2>
          <ul className="mx-auto grid max-w-xl gap-5">
            {authors.map((a) => (
              <li key={a.slug} className="rounded-[20px] border border-border bg-card p-6 text-center shadow-e1" data-reveal>
                <span className="mx-auto grid size-20 place-items-center rounded-full bg-primary-soft text-primary"><UserRound className="size-10" /></span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink"><Link href={`/authors/${a.slug}`}>{a.name}</Link></h3>
                <p className="text-sm text-muted">{a.role}</p>
                <p className="mt-3 text-sm text-text">{a.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" aria-labelledby="values">
        <div className="container-site">
          <h2 id="values" className="h2 mb-10 text-center" data-reveal>What we believe</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <li key={v.title} className="rounded-[20px] border border-border bg-card p-6 shadow-e1" data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
                <Glyph kind={v.glyph} size={44} />
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-text">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section pt-0" aria-labelledby="facts">
        <div className="container-site max-w-3xl">
          <h2 id="facts" className="h2 mb-6 text-center" data-reveal>{siteConfig.name} at a glance</h2>
          <dl className="grid gap-4 rounded-[20px] border border-border bg-card p-6 shadow-e1 sm:grid-cols-2" data-reveal>
            <div><dt className="text-sm text-muted">What we do</dt><dd className="mt-1 text-ink">AI search visibility and generative engine optimization (GEO)</dd></div>
            <div><dt className="text-sm text-muted">AI engines we track</dt><dd className="mt-1 text-ink">ChatGPT, Gemini, Perplexity, Claude, Copilot and Google AI Overviews</dd></div>
            <div><dt className="text-sm text-muted">Who we work with</dt><dd className="mt-1 text-ink">Businesses of every kind, from dealerships and medspas to dental, legal and home services</dd></div>
            <div><dt className="text-sm text-muted">Headquarters</dt><dd className="mt-1 text-ink"><address className="not-italic">{siteConfig.contact.address.street}, {siteConfig.contact.address.city}, {siteConfig.contact.address.region} {siteConfig.contact.address.postalCode}</address></dd></div>
            <div><dt className="text-sm text-muted">Email</dt><dd className="mt-1"><a className="link-underline text-primary-text" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></dd></div>
            <div><dt className="text-sm text-muted">Pricing</dt><dd className="mt-1 text-ink">Custom plans after a free AI visibility review</dd></div>
          </dl>
        </div>
      </section>
      {PRESS.length > 0 && (
        <section className="section pt-0" aria-labelledby="press">
          <div className="container-site text-center"><h2 id="press" className="h3 mb-6">{siteConfig.name} in the press</h2><ul className="flex flex-wrap justify-center gap-8 text-muted">{PRESS.map((p) => <li key={p}>{p}</li>)}</ul></div>
        </section>
      )}
      <FinalCTA />
    </>
  );
}
