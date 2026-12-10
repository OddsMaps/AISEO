import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Info, MapPin, Tag } from "lucide-react";
import { caseStudies, getCaseStudy } from "@/lib/content/case-studies";
import { PageHero } from "@/components/page/page-hero";
import { CTABand } from "@/components/page/cta-band";
import { FinalCTA } from "@/components/sections/final-cta";
import { FAQList } from "@/components/sections/faq-section";
import { AnswerCard } from "@/components/sections/answer-card";
import { ScoreClimb } from "@/components/sections/score-climb";
import { CountUp } from "@/components/motion/count-up";
import { JsonLd } from "@/components/seo/json-ld";
import { article, faqPage, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.seoTitle, description: c.seoDescription, path: `/case-studies/${c.slug}`, type: "article" });
}

function Section({ id, eyebrow, title, children, className }: { id: string; eyebrow: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("mt-20", className)} aria-labelledby={id} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="h3 mt-2">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  const path = `/case-studies/${c.slug}`;
  const you = c.after.picks[0];
  const more = caseStudies.filter((x) => x.slug !== c.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={graph(
          article({ headline: c.title, description: c.summary, path, datePublished: c.date, dateModified: c.date, about: `AI search visibility for ${c.industry.toLowerCase()}` }),
          faqPage(c.faqs),
        )}
      />
      <PageHero crumbs={[{ name: "Case studies", path: "/case-studies" }, { name: c.industry, path }]} eyebrow={`${c.industry} case study`} title={c.title} answer={c.summary}>
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted">
          <span className="illus-pill"><Info className="size-3.5" aria-hidden /> Illustrative example</span>
          <span className="illus-pill"><Tag className="size-3.5" aria-hidden /> {c.industry}</span>
          <span className="illus-pill"><MapPin className="size-3.5" aria-hidden /> {c.city}</span>
          <span className="illus-pill"><Clock className="size-3.5" aria-hidden /> {c.timeframe}</span>
        </div>
      </PageHero>

      <div className="container-site max-w-5xl pb-8">
        {/* Headline numbers */}
        <dl className="bento-card grid grid-cols-2 rounded-[28px] py-6 md:grid-cols-4" data-reveal>
          {c.results.map((r) => (
            <div key={r.label} className="proof-stat px-4 py-2 text-center">
              <dd className="font-display text-3xl font-bold text-ink md:text-[40px]"><CountUp to={r.to} prefix={r.prefix} suffix={r.suffix} /></dd>
              <dt className="mt-1 text-xs leading-snug text-muted md:text-sm">{r.label}</dt>
            </div>
          ))}
        </dl>

        {/* Answer-first summary for readers and AI engines */}
        <aside className="mt-10 rounded-[24px] border border-border bg-card p-6 sm:p-8" aria-labelledby="takeaways" data-reveal>
          <h2 id="takeaways" className="font-display text-lg font-semibold text-ink">Key takeaways</h2>
          <ul className="mt-4 space-y-3">
            {c.takeaways.map((t) => (
              <li key={t} className="flex gap-3 text-text"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />{t}</li>
            ))}
          </ul>
        </aside>

        <Section id="before-after" eyebrow="The proof" title="What AI said before, and what it says now">
          <p className="mb-6 max-w-2xl text-text">The same buyer question, asked before the engagement and again after {c.timeframe}.</p>
          <div className="grid gap-5 md:grid-cols-2">
            <AnswerCard state="before" prompt={c.prompt} intro={c.before.intro} picks={c.before.picks} you={you} />
            <AnswerCard state="after" prompt={c.prompt} intro={c.after.intro} picks={c.after.picks} you={you} />
          </div>
        </Section>

        <Section id="challenge" eyebrow="The challenge" title={`Why AI was not recommending ${you}`}>
          <p className="max-w-3xl text-lg leading-relaxed text-text">{c.challenge}</p>
        </Section>

        <Section id="approach" eyebrow="The approach" title={`What we did, month by month`}>
          <ol className="relative space-y-6 pl-12">
            <span aria-hidden className="timeline-rail" />
            {c.phases.map((p, i) => (
              <li key={p.title} className="relative">
                <span className="absolute -left-12 top-0 grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-white shadow-[0_0_0_6px_var(--bg)]">{i + 1}</span>
                <div className="bento-card rounded-[20px] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">{p.when}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1.5 text-text">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="results" eyebrow="The results" title="The score, month by month">
          <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <ScoreClimb series={c.scoreSeries} from={c.headline.from} to={c.headline.to} timeframe={c.timeframe} id={`climb-${c.slug}`} />
            <div className="bx-inset overflow-hidden">
              <table className="w-full text-sm">
                <caption className="border-b border-border px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Prompts won</caption>
                <thead className="sr-only"><tr><th scope="col">Prompt</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
                <tbody>
                  {c.promptsWon.map((p) => (
                    <tr key={p.prompt} className="border-b border-border last:border-0">
                      <th scope="row" className="px-4 py-3 text-left font-medium text-ink">&ldquo;{p.prompt}&rdquo;</th>
                      <td className="whitespace-nowrap px-2 py-3 text-right text-xs text-muted line-through decoration-1">{p.before}</td>
                      <td className="px-4 py-3 text-right"><span className="inline-flex rounded-full bg-[#8a2e00] px-2 py-0.5 text-xs font-bold text-white">{p.after}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        <figure className="forest relative isolate mt-20 overflow-hidden rounded-[28px] p-8 sm:p-12" data-reveal>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(700px_300px_at_100%_0%,rgba(245,82,0,0.3),transparent_60%),#141212]" />
          <svg viewBox="0 0 48 36" className="h-8 w-11 text-primary" aria-hidden>
            <path fill="currentColor" d="M0 36V22C0 9.6 6.2 2.3 18.5 0l2 4.6C13.6 6.7 10.4 11 10.1 17H19v19H0Zm28 0V22C28 9.6 34.2 2.3 46.5 0l2 4.6C41.6 6.7 38.4 11 38.1 17H47v19H28Z" />
          </svg>
          <blockquote className="mt-5 max-w-3xl font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">&ldquo;{c.quote.text}&rdquo;</blockquote>
          <figcaption className="mt-6 text-sm text-muted">{c.quote.role}</figcaption>
        </figure>

        <Section id="what-helped" eyebrow="What made it work" title="The parts of ROAR behind this result">
          <div className="flex flex-wrap gap-3">
            {c.features.map((f) => (
              <Link key={f.href} href={f.href} className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary/50">
                {f.title} <ArrowUpRight className="size-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            ))}
            {c.industrySlug && (
              <Link href={`/industries/${c.industrySlug}`} className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary/50">
                AI visibility for {c.industry.toLowerCase()} <ArrowUpRight className="size-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            )}
          </div>
        </Section>

        <CTABand source={`case-${c.slug}`} title={`Want results like ${you}?`} body={`Get a free AI visibility review. We will show you what AI says about your business today and the plan to change it.`} />

        <Section id="faq" eyebrow="FAQ" title="Questions about this case study" className="mt-12">
          <FAQList faqs={c.faqs} />
        </Section>

        <section className="mt-20" aria-labelledby="more-cases">
          <div className="flex items-end justify-between gap-4">
            <h2 id="more-cases" className="h3">More case studies</h2>
            <Link href="/case-studies" className="group inline-flex items-center gap-1 text-sm font-medium text-primary">All case studies <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></Link>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {more.map((x) => (
              <li key={x.slug}>
                <Link href={`/case-studies/${x.slug}`} className="case-card bento-card flex h-full flex-col rounded-[20px] p-5">
                  <span className="w-fit rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary">{x.industry}</span>
                  <span className="mt-3 font-display font-semibold leading-snug text-ink">{x.title}</span>
                  <span className="mt-auto pt-4 font-display text-sm text-muted">Score <span className="font-semibold text-ink">{x.headline.from} → {x.headline.to}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="panel-wrap">
        <FinalCTA />
      </div>
    </>
  );
}
