import Image from "next/image";
import { Info } from "lucide-react";
import { featuredCase, testimonials } from "@/lib/content/home";
import { engines } from "@/lib/config";
import { CTAButton } from "@/components/funnel/cta-button";
import { CountUp } from "@/components/motion/count-up";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import { SectionHeader } from "./section-header";
import { TestimonialCarousel } from "./testimonial-carousel";

const MONTHS = ["Month 1", "2", "3", "4", "5", "Month 6"];

/** The score climbing from before to after, drawn as one confident line. */
function Climb() {
  const w = 560, h = 150, pad = 14;
  const pts = featuredCase.curve.map((v, i) => [pad + (i / (featuredCase.curve.length - 1)) * (w - pad * 2), h - ((v - 12) / 66) * h] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [x0, y0] = pts[0];
  const [x1, y1] = pts.at(-1)!;
  return (
    <div className="bx-inset relative overflow-hidden p-4 sm:p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">AI visibility score</p>
          <p className="mt-1 flex items-baseline gap-2 font-display text-ink">
            <span className="text-lg font-semibold text-muted line-through decoration-1">{featuredCase.before}</span>
            <span className="text-[44px] font-bold leading-none tabular"><CountUp to={featuredCase.after} duration={1.8} /></span>
            <span className="text-sm font-semibold text-primary">in 6 months</span>
          </p>
        </div>
        <span className="bx-chip">+{featuredCase.after - featuredCase.before} pts</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h + 24}`} className="mt-4 h-auto w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="climb-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#F55200" stopOpacity="0.28" />
            <stop offset="1" stopColor="#F55200" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="climb-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#8A2E00" />
            <stop offset="1" stopColor="#F55200" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} className="bx-gridline" />)}
        <path d={`${line} L${x1} ${h} L${x0} ${h} Z`} fill="url(#climb-area)" className="bx-area" />
        <path d={line} pathLength={1} className="chart-draw" fill="none" stroke="url(#climb-line)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={x0} cy={y0} r="5" fill="#fff" stroke="#b9b5ae" strokeWidth="2.5" />
        <circle cx={x1} cy={y1} r="14" className="climb-halo" />
        <circle cx={x1} cy={y1} r="6" className="bx-dot" />
        {MONTHS.map((m, i) => (
          <text key={i} x={pts[i][0]} y={h + 20} textAnchor={i === 0 ? "start" : i === MONTHS.length - 1 ? "end" : "middle"} className="bx-axis">{m}</text>
        ))}
      </svg>
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
        <span className="mb-0.5 w-full text-[11px] text-muted">Now recommended on</span>
        {engines.map((e, i) => (
          <span key={e} className="climb-engine inline-flex items-center gap-1 rounded-full border border-border bg-card px-1.5 py-0.5 text-[10.5px] text-ink" style={{ "--i": i } as React.CSSProperties}>
            <EngineGlyph engine={e} /> {e}
          </span>
        ))}
      </div>
    </div>
  );
}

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
            <Climb />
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
