import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Eye, Gauge, Info, LineChart, ListChecks, Radar, ShieldCheck } from "lucide-react";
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
import { ScoreClimb } from "@/components/sections/score-climb";

export const metadata: Metadata = pageMetadata({
  title: "AI Visibility Results: Proof It Works",
  description: "The results of AI visibility work: average score lift, buyer prompts won and before and after ChatGPT answers across six industries, measured monthly.",
  path: "/results",
});

const MONTHS = Math.max(...caseStudies.map((c) => c.scoreSeries.length));
const avgSeries = Array.from({ length: MONTHS }, (_, i) => {
  const vals = caseStudies.map((c) => c.scoreSeries[Math.min(i, c.scoreSeries.length - 1)]);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
});
const flips = caseStudies.flatMap((c) => c.promptsWon.filter((p) => p.after === "#1").slice(0, 1).map((p) => ({ ...p, c })));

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
          webPage("WebPage", "AI visibility results", "/results"),
          itemList("AI visibility case studies", caseStudies.map((c) => ({ name: c.title, path: `/case-studies/${c.slug}`, description: c.summary }))),
          faqPage(resultsFaqs),
        )}
      />
      <PageHero
        crumbs={[{ name: "Results", path: "/results" }]}
        eyebrow="Results"
        title={<>The results: AI <span className="text-gradient">starts recommending you</span></>}
        answer={`Across six industries, ${siteConfig.name} clients raised their AI Visibility Score by an average of ${avgLift} points and became a top pick in ChatGPT, Gemini, Perplexity and Google AI answers within three to six months.`}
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
              <Link href={`/case-studies/${featured.slug}`} className="group mt-6 inline-flex w-fit items-center gap-1.5 font-medium text-primary">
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

      {/* The average climb */}
      <section className="section pt-0" aria-labelledby="climb-title">
        <div className="container-site grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div data-reveal>
            <p className="eyebrow">The average client</p>
            <h2 id="climb-title" className="h2 mt-3">From barely mentioned to a <span className="text-gradient">top pick</span></h2>
            <p className="mt-4 text-lg text-text">Averaged across every case, the AI Visibility Score climbs from {avgSeries[0]} to {avgSeries.at(-1)} in {MONTHS} months. The first mentions show up early, then the gains compound as reviews, citations and content build.</p>
            <ul className="mt-6 space-y-3 text-[15px] text-text">
              <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />Month 1 to 2: business data fixed everywhere AI looks</li>
              <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />Month 2 to 4: answer-first content and review momentum</li>
              <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />Month 4 to 6: named first for the prompts that bring buyers</li>
            </ul>
          </div>
          <div className="bento-card rounded-[28px] p-3" data-reveal>
            <ScoreClimb series={avgSeries} from={avgSeries[0]} to={avgSeries.at(-1)!} timeframe={`${MONTHS} months`} id="avg-climb" />
          </div>
        </div>
      </section>

      {/* Outcomes by industry */}
      <section className="section pt-0" aria-labelledby="outcomes-title">
        <div className="container-site">
          <SectionHeader id="outcomes-title" eyebrow="By industry" title={<>The same lift, <span className="text-gradient">in every category</span></>} subtitle="One headline outcome from each case study. Open any card for the full story." />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((c, i) => {
              const out = c.results.find((r) => r.prefix === "+") ?? c.results[0];
              return (
                <li key={c.slug} data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
                  <Link href={`/case-studies/${c.slug}`} className="case-card group bento-card flex h-full flex-col rounded-[24px] p-6">
                    <span className="flex items-center justify-between">
                      <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary">{c.industry}</span>
                      <ArrowUpRight className="size-4 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden />
                    </span>
                    <span className="mt-5 font-display text-5xl font-bold tracking-tight text-ink"><CountUp to={out.to} prefix={out.prefix} suffix={out.suffix} /></span>
                    <span className="mt-1 text-[15px] text-text">{out.label}</span>
                    <span className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4 text-sm text-muted">
                      <span className="truncate">{c.after.picks[0]} · {c.city}</span>
                      <span className="shrink-0 whitespace-nowrap font-display tabular"><span className="line-through decoration-1">{c.headline.from}</span> <span className="font-semibold text-ink">{c.headline.to}</span></span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Prompts flipped to #1 */}
      <section className="section pt-0" aria-labelledby="flips-title">
        <div className="container-site">
          <SectionHeader id="flips-title" eyebrow="Prompts won" title={<>Buyer questions where clients <span className="text-gradient">became #1</span></>} subtitle="The exact prompt, where the business ranked in the AI answer before, and where it ranks now." />
          <div className="bento-card overflow-hidden rounded-[24px]" data-reveal>
            <ul className="divide-y divide-border">
              {flips.map(({ prompt, before, after, c }) => (
                <li key={c.slug} className="prompt-row grid items-center gap-3 px-5 py-4 sm:grid-cols-[1fr_auto_auto] sm:gap-8">
                  <span>
                    <span className="block font-medium text-ink">&ldquo;{prompt}&rdquo;</span>
                    <span className="text-xs text-muted">{c.after.picks[0]} · {c.industry}, {c.city}</span>
                  </span>
                  <span className="text-sm text-muted">Before: <span className="font-medium text-text">{before}</span></span>
                  <span className="w-fit rounded-full bg-primary px-3 py-1 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(245,82,0,.7)]">Now {after}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/case-studies" className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 font-medium text-ink shadow-e1 transition-colors hover:border-primary/40">
              Read all {caseStudies.length} case studies <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="method-title">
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

      <section className="section pt-0" aria-labelledby="results-faq">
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
