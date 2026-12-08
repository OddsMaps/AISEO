import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Eye, HeartHandshake, Target, UserRound } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { FinalCTA } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { authors } from "@/lib/content/authors";
import { siteConfig } from "@/lib/config";
import { graph, organization, person, webPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About AISEO: The AI Search Visibility Company",
  description: "AISEO helps dealerships, medspas and local businesses get recommended by ChatGPT, Gemini, Perplexity and Google AI. Meet the team and our mission.",
  path: "/about",
});

const VALUES = [
  { icon: Eye, title: "Radical clarity", body: "Every client sees exactly what AI says about them, prompt by prompt." },
  { icon: HeartHandshake, title: "Honest promises", body: "We never guarantee rankings. We show progress you can verify." },
  { icon: Target, title: "Specialists, not generalists", body: "We go deep in the industries we serve." },
  { icon: Compass, title: "Built for what's next", body: "AI search changes monthly. So do our playbooks." },
];

// TODO: press mentions. Leave empty until there are real ones; the block hides itself.
const PRESS: string[] = [];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph(webPage("AboutPage", `About ${siteConfig.name}`, "/about"), organization(), ...authors.map((a) => person({ name: a.name, jobTitle: a.role, path: `/authors/${a.slug}`, sameAs: a.sameAs })))} />
      <PageHero crumbs={[{ name: "About", path: "/about" }]} eyebrow="About us" title={<>We help businesses get <span className="text-gradient">recommended by AI</span></>} answer={siteConfig.definition} />
      <section className="section pt-0">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <h2 className="h2">Our mission</h2>
            <p className="mt-4 text-lg text-text">Customers no longer scroll through ten blue links. They ask an AI assistant who to trust, and get two or three names. We exist so that great local businesses are among them.</p>
          </div>
          <div data-reveal>
            <h2 className="h2">Our story</h2>
            {/* TODO: real founding story */}
            <p className="mt-4 text-lg text-text">Placeholder: add the founders&apos; story here, including their prior business exit and years marketing dealerships and medspas, and the moment they saw customers shifting from Google to AI.</p>
          </div>
        </div>
      </section>
      <section className="section bg-surface" aria-labelledby="team">
        <div className="container-site">
          <h2 id="team" className="h2 mb-10 text-center" data-reveal>The team</h2>
          <ul className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
            {authors.map((a) => (
              <li key={a.slug} className="rounded-[20px] border border-border bg-card p-6 text-center shadow-e1" data-reveal>
                {/* TODO: real photo */}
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
                <span className="grid size-10 place-items-center rounded-[10px] bg-primary-soft text-primary"><v.icon className="size-5" strokeWidth={1.75} /></span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-text">{v.body}</p>
              </li>
            ))}
          </ul>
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
