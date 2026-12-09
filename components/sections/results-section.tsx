import Image from "next/image";
import { Info } from "lucide-react";
import { featuredCase, testimonials } from "@/lib/content/home";
import { CTAButton } from "@/components/funnel/cta-button";
import { CountUp } from "@/components/motion/count-up";
import { SectionHeader } from "./section-header";
import { ScoreClimb } from "./score-climb";
import { TestimonialCarousel } from "./testimonial-carousel";

export function ResultsSection() {
  return (
    <section className="section" aria-labelledby="results-title">
      <div className="container-site">
        <SectionHeader id="results-title" eyebrow="Results" title={<>What happens when AI <span className="text-gradient">starts recommending you</span></>} subtitle="One engagement, six months, from invisible to the name AI gives first." />

        <div className="bento-card grid gap-3 rounded-[32px] p-3 lg:grid-cols-[1.3fr_1fr]" data-reveal>
          {/* Case study */}
          <div className="flex flex-col gap-3 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-ink">
                <span className="text-muted">Case study</span> · {featuredCase.client}
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-muted">
                <Info className="size-3.5" aria-hidden /> Illustrative example
              </span>
            </div>
            <ScoreClimb series={featuredCase.curve} from={featuredCase.before} to={featuredCase.after} timeframe="6 months" />
            <dl className="grid gap-3 sm:grid-cols-3">
              {featuredCase.metrics.map((m) => {
                const max = Math.max(...m.spark);
                return (
                  <div key={m.label} className="bx-inset flex flex-col p-4">
                    <dd className="font-display text-[28px] font-bold leading-none text-ink">
                      <CountUp to={m.to} prefix={m.prefix} suffix={m.suffix} />
                    </dd>
                    <dt className="mt-1.5 text-xs leading-snug text-muted">{m.label}</dt>
                    <div className="mt-auto flex h-7 items-end gap-1 pt-3" aria-hidden>
                      {m.spark.map((v, i) => (
                        <span key={i} className="metric-bar flex-1 rounded-sm" style={{ height: `${(v / max) * 100}%`, "--i": i } as React.CSSProperties} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* Testimonials on a dark silk panel */}
          <div className="forest relative isolate flex flex-col overflow-hidden rounded-[24px] p-7 sm:p-9">
            <Image src="/art/silk-dark-2.webp" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="silk-drift -z-10 object-cover opacity-70" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_0%_100%,rgba(20,18,18,0.95),rgba(20,18,18,0.55)_60%,rgba(20,18,18,0.35))]" />
            <svg viewBox="0 0 48 36" className="h-9 w-12 text-primary" aria-hidden>
              <path fill="currentColor" d="M0 36V22C0 9.6 6.2 2.3 18.5 0l2 4.6C13.6 6.7 10.4 11 10.1 17H19v19H0Zm28 0V22C28 9.6 34.2 2.3 46.5 0l2 4.6C41.6 6.7 38.4 11 38.1 17H47v19H28Z" />
            </svg>
            <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">What clients say</p>
            <div className="mt-3 flex-1">
              <TestimonialCarousel items={testimonials} />
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <CTAButton source="results" />
        </div>
      </div>
    </section>
  );
}
