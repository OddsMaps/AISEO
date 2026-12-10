import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, BookOpenCheck, CalendarRange, Info, MessageSquareQuote, SearchCheck, Target, TrendingUp } from "lucide-react";
import { caseStudies, caseStudyFaqs } from "@/lib/content/case-studies";
import { siteConfig } from "@/lib/config";
import { PageHero } from "@/components/page/page-hero";
import { FinalCTA } from "@/components/sections/final-cta";
import { FAQList } from "@/components/sections/faq-section";
import { SectionHeader } from "@/components/sections/section-header";
import { AnswerCard } from "@/components/sections/answer-card";
import { CTAButton } from "@/components/funnel/cta-button";
import { JsonLd } from "@/components/seo/json-ld";
import { faqPage, graph, itemList, webPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { CaseStudiesGrid } from "./case-studies-grid";

export const metadata: Metadata = pageMetadata({
  title: "AI Visibility Case Studies by Industry",
  description: "Six step-by-step AI visibility case studies: what ChatGPT said before, what changed month by month, and the prompts won for medspas, dealers, dentists and more.",
  path: "/case-studies",
});

const INSIDE = [
  { icon: SearchCheck, title: "The starting point", body: "The real buyer prompt, the score on day one and who AI recommended instead." },
  { icon: MessageSquareQuote, title: "The AI answer, before and after", body: "What ChatGPT actually said, side by side with what it says now." },
  { icon: Target, title: "Why AI skipped them", body: "The specific gaps in data, reviews and content that kept them out of answers." },
  { icon: CalendarRange, title: "Month by month plan", body: "Every phase of the work, in the order it happened, with what it changed." },
  { icon: TrendingUp, title: "Results and prompts won", body: "The score climb, the business outcome and every tracked prompt that flipped." },
  { icon: BookOpenCheck, title: "What you can copy", body: "Key takeaways any business in the same category can act on." },
];

export default function CaseStudiesPage() {
  const featured = caseStudies[0];
  const you = featured.after.picks[0];
  const industries = Array.from(new Set(caseStudies.map((c) => c.industry)));
  return (
    <>
      <JsonLd
        data={graph(
          webPage("CollectionPage", "AI visibility case studies", "/case-studies"),
          itemList("AI visibility case studies", caseStudies.map((c) => ({ name: c.title, path: `/case-studies/${c.slug}`, description: c.summary }))),
          faqPage(caseStudyFaqs),
        )}
      />
      <PageHero
        crumbs={[{ name: "Case studies", path: "/case-studies" }]}
        eyebrow="Case studies"
        title={<>How businesses got <span className="text-gradient">recommended by AI</span></>}
        answer={`Full, step-by-step stories of how ${siteConfig.name} took businesses from invisible to recommended in ChatGPT, Gemini, Perplexity and Google AI. Each one shows the AI answer before, what changed month by month and the prompts won.`}
      >
        <span className="illus-pill"><Info className="size-3.5" aria-hidden /> Illustrative examples based on typical engagements</span>
        <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Industries covered">
          {industries.map((i) => (
            <li key={i} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-text shadow-e1">{i}</li>
          ))}
        </ul>
      </PageHero>

      {/* Featured story */}
      <section className="section pt-0" aria-labelledby="featured-story">
        <div className="container-site">
          <Link href={`/case-studies/${featured.slug}`} className="case-card group bento-card grid overflow-hidden rounded-[32px] p-2 lg:grid-cols-[1.05fr_1fr]" data-reveal>
            <div className="forest relative isolate flex min-h-[380px] flex-col overflow-hidden rounded-[26px] p-6 sm:p-8">
              <Image src="/art/silk-dark-2.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#141212] via-[#141212]/50 to-transparent" />
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">Featured story</span>
                <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs text-white/80 backdrop-blur">{featured.industry} · {featured.city}</span>
              </div>
              <div className="mt-auto">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/70">AI visibility score</p>
                <p className="mt-1 flex items-baseline gap-3 font-display text-white">
                  <span className="text-2xl font-semibold text-white/50 line-through decoration-1">{featured.headline.from}</span>
                  <span className="text-7xl font-bold leading-none [text-shadow:0_0_40px_rgba(245,82,0,.6)]">{featured.headline.to}</span>
                  <span className="text-sm font-semibold text-[#ffb38a]">in {featured.timeframe}</span>
                </p>
                <h2 id="featured-story" className="mt-5 max-w-lg font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">{featured.title}</h2>
                <span className="mt-5 inline-flex items-center gap-2 font-medium text-[#ffb38a]">
                  Read the full story <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </div>
            <div className="grid content-center gap-4 p-4 sm:p-6">
              <AnswerCard state="before" prompt={featured.prompt} intro={featured.before.intro} picks={featured.before.picks} you={you} compact />
              <AnswerCard state="after" prompt={featured.prompt} intro={featured.after.intro} picks={featured.after.picks} you={you} compact />
            </div>
          </Link>
        </div>
      </section>

      {/* The library */}
      <section className="section pt-0" aria-labelledby="library">
        <div className="container-site">
          <SectionHeader id="library" eyebrow="The library" title={<>Every industry, <span className="text-gradient">the same playbook</span></>} subtitle="If customers ask AI who to choose in your category, the same approach applies. Pick an industry or read them all." />
          <CaseStudiesGrid items={caseStudies} />
        </div>
      </section>

      {/* At a glance: an answer engine friendly summary table */}
      <section className="section pt-0" aria-labelledby="glance">
        <div className="container-site">
          <SectionHeader id="glance" eyebrow="At a glance" title={<>Every case study <span className="text-gradient">in one table</span></>} subtitle="Starting score, ending score, the prompt that mattered most and how long it took." />
          <div className="bento-card overflow-x-auto rounded-[24px]" data-reveal>
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">Summary of AI visibility case studies</caption>
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-[0.12em] text-muted">
                  <th scope="col" className="px-5 py-4 font-medium">Business</th>
                  <th scope="col" className="px-5 py-4 font-medium">Top prompt won</th>
                  <th scope="col" className="px-5 py-4 font-medium">Score</th>
                  <th scope="col" className="px-5 py-4 font-medium">Outcome</th>
                  <th scope="col" className="px-5 py-4 font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {caseStudies.map((c) => {
                  const out = c.results.find((r) => r.prefix === "+") ?? c.results[0];
                  return (
                    <tr key={c.slug} className="prompt-row border-b border-border last:border-0">
                      <th scope="row" className="px-5 py-4 font-normal">
                        <Link href={`/case-studies/${c.slug}`} className="group inline-flex items-center gap-1 font-semibold text-ink hover:text-primary">
                          {c.after.picks[0]} <ArrowUpRight className="size-3.5 text-primary opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                        </Link>
                        <span className="block text-xs text-muted">{c.industry}, {c.city}</span>
                      </th>
                      <td className="px-5 py-4 text-text">&ldquo;{c.prompt}&rdquo;</td>
                      <td className="px-5 py-4 font-display tabular">
                        <span className="text-muted line-through decoration-1">{c.headline.from}</span> <span className="font-semibold text-ink">{c.headline.to}</span>
                      </td>
                      <td className="px-5 py-4"><span className="font-semibold text-primary">{out.prefix}{out.to}{out.suffix}</span> <span className="text-text">{out.label}</span></td>
                      <td className="px-5 py-4 text-text">{c.timeframe}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What is inside each story */}
      <section className="section pt-0" aria-labelledby="inside">
        <div className="container-site">
          <SectionHeader id="inside" eyebrow="What you will learn" title={<>Inside every <span className="text-gradient">case study</span></>} subtitle="Each story follows the same structure, so you can compare them and see exactly what would apply to you." />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INSIDE.map((m, i) => (
              <li key={m.title} className="bento-card rounded-[24px] p-6" data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
                <span className="grid size-11 place-items-center rounded-2xl border border-border bg-card text-primary"><m.icon className="size-5" aria-hidden /></span>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink">{m.title}</h3>
                <p className="mt-2 text-[15px] text-text">{m.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cross link to the proof page */}
      <section className="section pt-0" aria-label="Your turn">
        <div className="container-site">
          <div className="forest relative isolate grid gap-8 overflow-hidden rounded-[32px] px-6 py-12 sm:px-10 md:grid-cols-[1.3fr_1fr] md:items-center md:py-14" data-reveal>
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(900px_400px_at_85%_0%,rgba(245,82,0,0.28),transparent_60%),#141212]" />
            <div>
              <p className="eyebrow">Your turn</p>
              <h2 className="h2 mt-3">Want to see your own before and after?</h2>
              <p className="mt-4 max-w-xl text-text">Your free review shows what AI says about your business today, who it recommends instead and the plan to change it.</p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <CTAButton source="case-studies-band" />
                <Link href="/results" className="group inline-flex items-center gap-1.5 font-medium text-ink">
                  See the results across all clients <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
              <p className="mt-3 text-xs text-muted">{siteConfig.trustLine}</p>
            </div>
            <dl className="grid grid-cols-2 gap-3">
              {[
                { v: `${caseStudies.length}`, l: "full case studies" },
                { v: `${caseStudies.reduce((s, c) => s + c.promptsWon.length, 0)}`, l: "prompt flips shown" },
                { v: `${industries.length}`, l: "industries" },
                { v: "3 to 6", l: "months each" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
                  <dd className="font-display text-3xl font-bold text-ink">{s.v}</dd>
                  <dt className="mt-1 text-xs text-muted">{s.l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="cs-faq">
        <div className="container-site max-w-3xl">
          <SectionHeader id="cs-faq" eyebrow="FAQ" title="Questions about our case studies" />
          <FAQList faqs={caseStudyFaqs} />
        </div>
      </section>

      <div className="panel-wrap">
        <FinalCTA />
      </div>
    </>
  );
}
