import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Eye, Gauge, Info, LineChart, ListChecks, Radar, ShieldCheck } from "lucide-react";
import { caseStudies, resultsFaqs } from "@/lib/content/case-studies";
import { engines, siteConfig } from "@/lib/config";
import { PageHero } from "@/components/page/page-hero";
import { FinalCTA } from "@/components/sections/final-cta";
import { FAQList } from "@/components/sections/faq-section";
import { SectionHeader } from "@/components/sections/section-header";
import { AnswerCard } from "@/components/sections/answer-card";
import { CountUp } from "@/components/motion/count-up";
import { CTAButton } from "@/components/funnel/cta-button";
import { JsonLd } from "@/components/seo/json-ld";
import { faqPage, graph, itemList, webPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { ResultsGrid } from "./results-grid";

export const metadata: Metadata = pageMetadata({
  title: "AI Visibility Case Studies: How Businesses Get Recommended by AI",
  description: "Step-by-step AI visibility case studies: how medspas, dealerships, dentists, law firms, restaurants and home services got recommended by ChatGPT, Gemini and Google AI.",
  path: "/results",
});

const avgLift = Math.round(caseStudies.reduce((s, c) => s + (c.headline.to - c.headline.from), 0) / caseStudies.length);
const promptsWon = caseStudies.reduce((s, c) => s + (c.results.find((r) => /prompts/.test(r.label))?.to ?? 0), 0);

const METHOD = [
  { icon: ListChecks, title: "Fixed prompt set", body: "We agree on the real buyer prompts that matter to you and track the same set every month." },
  { icon: Radar, title: `${engines.length} AI engines`, body: `${engines.join(", ")}. Every answer is captured and stored.` },
  { icon: Gauge, title: "One clear score", body: "Your AI Visibility Score blends how often you are named, where you appear and how you are described." },
  { icon: LineChart, title: "Monthly proof", body: "A report shows prompts won and lost, the sources AI cites and what we are doing next." },
];

const PROMISES = [
  { icon: Eye, title: "See it before you commit", body: "Your free review shows exactly what AI says about you today, live, with competitors side by side." },
  { icon: ListChecks, title: "Every prompt is visible", body: "You see every prompt we track and every answer, so progress is something you can check yourself." },
  { icon: ShieldCheck, title: "No guarantees we can't keep", body: "Nobody controls AI answers. We improve the signals AI relies on and report honestly on what moves." },
];

export default function ResultsPage() {
  const featured = caseStudies[0];
  const you = featured.after.picks[0];
  return (
    <>
      <JsonLd
        data={graph(
          webPage("CollectionPage", "AI visibility case studies", "/results"),
          itemList("AI visibility case studies", caseStudies.map((c) => ({ name: c.title, path: `/results/${c.slug}`, description: c.summary }))),
          faqPage(resultsFaqs),
        )}
      />
      <PageHero
        crumbs={[{ name: "Results", path: "/results" }]}
        eyebrow="Results"
        title={<>Businesses that AI <span className="text-gradient">now recommends</span></>}
        answer={`${siteConfig.name} gets businesses named in ChatGPT, Gemini, Perplexity and Google AI answers. These case studies show the starting point, exactly what changed and the results three to six months later.`}
      >
        <span className="illus-pill"><Info className="size-3.5" aria-hidden /> Illustrative examples based on typical engagements</span>
        <dl className="bento-card mt-8 grid w-full max-w-4xl grid-cols-2 rounded-[24px] py-6 md:grid-cols-4">
          {[
            { v: <CountUp to={avgLift} prefix="+" />, l: "average score lift" },
            { v: <CountUp to={promptsWon} />, l: "buyer prompts won" },
            { v: <CountUp to={caseStudies.length} />, l: "industries shown" },
            { v: "3 to 6", l: "months to results" },
          ].map((s) => (
            <div key={s.l} className="proof-stat px-4 py-2 text-center">
              <dd className="font-display text-3xl font-bold text-ink md:text-4xl">{s.v}</dd>
              <dt className="mt-1 text-xs text-muted md:text-sm">{s.l}</dt>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* Featured: the before and after, side by side */}
      <section className="section pt-0" aria-labelledby="featured-title">
        <div className="container-site">
          <div className="bento-card grid gap-8 rounded-[32px] p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:p-10" data-reveal>
            <div className="flex flex-col">
              <p className="eyebrow">Featured case study</p>
              <h2 id="featured-title" className="h3 mt-3">{featured.title}</h2>
              <p className="mt-4 text-text">{featured.summary}</p>
              <dl className="mt-6 grid grid-cols-2 gap-3">
                {featured.results.slice(0, 4).map((r) => (
                  <div key={r.label} className="bx-inset p-4">
                    <dd className="font-display text-2xl font-bold text-ink"><CountUp to={r.to} prefix={r.prefix} suffix={r.suffix} /></dd>
                    <dt className="mt-1 text-xs leading-snug text-muted">{r.label}</dt>
                  </div>
                ))}
              </dl>
              <Link href={`/results/${featured.slug}`} className="group mt-6 inline-flex w-fit items-center gap-1.5 font-medium text-primary">
                Read the full case study <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <AnswerCard state="before" prompt={featured.prompt} intro={featured.before.intro} picks={featured.before.picks} you={you} compact />
              <AnswerCard state="after" prompt={featured.prompt} intro={featured.after.intro} picks={featured.after.picks} you={you} compact />
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="all-cases">
        <div className="container-site">
          <SectionHeader id="all-cases" eyebrow="Case studies" title={<>Every industry, <span className="text-gradient">the same playbook</span></>} subtitle="If customers ask AI who to choose in your category, the same approach applies. Pick an industry or read them all." />
          <ResultsGrid items={caseStudies} />
        </div>
      </section>

      <section className="section" aria-labelledby="method-title">
        <div className="container-site">
          <SectionHeader id="method-title" eyebrow="How we measure" title={<>Results you can <span className="text-gradient">check yourself</span></>} subtitle="Every number on this page comes from the same monthly measurement we run for clients." />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {METHOD.map((m, i) => (
              <li key={m.title} className="bento-card rounded-[24px] p-6" data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
                <span className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-2xl border border-border bg-card text-primary"><m.icon className="size-5" aria-hidden /></span>
                  <span className="font-display text-sm font-semibold text-muted">0{i + 1}</span>
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink">{m.title}</h3>
                <p className="mt-2 text-[15px] text-text">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="promise-title">
        <div className="container-site">
          <div className="forest relative isolate overflow-hidden rounded-[32px] px-6 py-12 sm:px-10 md:py-16" data-reveal>
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(900px_400px_at_80%_0%,rgba(245,82,0,0.25),transparent_60%),radial-gradient(700px_400px_at_0%_100%,rgba(245,82,0,0.12),transparent_60%),#141212]" />
            <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
              <div>
                <p className="eyebrow">Low risk, high upside</p>
                <h2 id="promise-title" className="h2 mt-3">The easiest marketing decision you will make this year</h2>
                <p className="mt-4 text-text">Start with a free review. You will see what AI says about you, who it recommends instead and what it would take to change that.</p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <CTAButton source="results-promise" />
                </div>
                <p className="mt-3 text-xs text-muted">{siteConfig.trustLine}</p>
              </div>
              <ul className="grid gap-3">
                {PROMISES.map((p) => (
                  <li key={p.title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary"><p.icon className="size-5" aria-hidden /></span>
                    <span>
                      <span className="block font-semibold text-ink">{p.title}</span>
                      <span className="mt-1 block text-sm text-text">{p.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="results-faq">
        <div className="container-site max-w-3xl">
          <SectionHeader id="results-faq" eyebrow="FAQ" title="Questions about results" />
          <FAQList faqs={resultsFaqs} />
        </div>
      </section>

      <div className="panel-wrap">
        <FinalCTA />
      </div>
    </>
  );
}
