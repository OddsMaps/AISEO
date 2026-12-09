import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { features } from "@/lib/content/features";
import { TiltCard } from "@/components/motion/tilt-card";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import { engines } from "@/lib/config";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";
import { FeatureIcon } from "./feature-icon";

const v = (o: Record<string, string | number>) => o as React.CSSProperties;

/** A small product "screen": hairline frame, title bar, layered surface. */
function Screen({ title, meta, children, className }: { title: string; meta?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("bx-screen mt-6", className)}>
      <div className="bx-bar">
        <span className="bx-dots" aria-hidden><i /><i /><i /></span>
        <span className="truncate">{title}</span>
        {meta && <span className="ml-auto flex items-center gap-1.5">{meta}</span>}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

const Live = () => (
  <>
    <span className="bx-live" aria-hidden /> Live
  </>
);

const TRACK = [88, 71, 64, 52, 46, 79];

function Tracker() {
  return (
    <Screen title="Visibility by engine" meta={<Live />}>
      <div className="grid gap-5 sm:grid-cols-[1fr_168px]">
        <ul className="space-y-2.5">
          {engines.map((e, i) => (
            <li key={e} className="grid grid-cols-[112px_1fr_36px] items-center gap-3 text-[12.5px]">
              <span className="flex items-center gap-2 text-ink"><EngineGlyph engine={e} /> {e}</span>
              <span className="bx-track"><span className="bx-fill" style={v({ "--w": `${TRACK[i]}%`, "--i": i })} /></span>
              <span className="text-right font-medium tabular-nums text-ink">{TRACK[i]}%</span>
            </li>
          ))}
        </ul>
        <div className="bx-inset flex flex-col items-center justify-center gap-2 p-4">
          <div className="relative size-[104px]">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r="42" className="bx-ring-bg" />
              <circle cx="50" cy="50" r="42" pathLength={100} className="bx-ring" style={v({ "--v": 72 })} />
            </svg>
            <div className="absolute inset-0 grid place-content-center text-center">
              <div className="font-display text-2xl font-bold leading-none tabular-nums text-ink">72</div>
              <div className="mt-1 text-[9.5px] uppercase tracking-wider text-muted">Score</div>
            </div>
          </div>
          <span className="bx-chip">+18 this month</span>
        </div>
      </div>
    </Screen>
  );
}

const SOV = [
  { n: "You", v: 44, d: "+12" },
  { n: "Competitor A", v: 23, d: "-4" },
  { n: "Competitor B", v: 18, d: "-3" },
  { n: "Competitor C", v: 11, d: "-1" },
];

function Competitors() {
  return (
    <Screen title="Share of AI voice" meta={<span className="text-muted">30 days</span>}>
      <ul className="space-y-3">
        {SOV.map((r, i) => (
          <li key={r.n} className="text-[12.5px]">
            <div className="mb-1.5 flex items-center gap-2">
              <span className={cn("grid size-5 place-items-center rounded-md text-[10px] font-semibold", i === 0 ? "bg-primary text-white" : "bg-surface text-muted")}>{i + 1}</span>
              <span className={cn(i === 0 ? "font-semibold text-ink" : "text-text")}>{r.n}</span>
              <span className="ml-auto font-medium tabular-nums text-ink">{r.v}%</span>
              <span className={cn("w-8 text-right tabular-nums text-[11px]", r.d.startsWith("+") ? "text-primary" : "text-muted")}>{r.d}</span>
            </div>
            <span className="bx-track"><span className={cn("bx-fill", i > 0 && "bx-fill-mute")} style={v({ "--w": `${r.v * 2}%`, "--i": i })} /></span>
          </li>
        ))}
      </ul>
    </Screen>
  );
}

function Content() {
  return (
    <Screen title="AI answer preview" meta={<span className="bx-chip">Cited</span>}>
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3 py-2 text-[12px] text-white">Best medspa in Scottsdale for natural Botox?</p>
      </div>
      <div className="mt-3 flex gap-2.5">
        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-border bg-card"><EngineGlyph engine="ChatGPT" /></span>
        <div className="text-[12px] leading-relaxed text-text">
          <p><span className="font-semibold text-ink">Glow Medspa</span> is a top rated choice, known for natural results and board certified injectors<sup className="bx-cite">1</sup><span className="bx-caret" aria-hidden /></p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="bx-src"><b>1</b> glowmedspa.com</span>
            <span className="bx-src"><b>2</b> Google reviews</span>
          </div>
        </div>
      </div>
    </Screen>
  );
}

const DIST = [82, 12, 4, 1, 1];

function Reviews() {
  return (
    <Screen title="Reputation signals" meta={<span className="text-muted">412 reviews</span>}>
      <div className="flex items-center gap-4">
        <div className="text-center">
          <div className="font-display text-[34px] font-bold leading-none tabular-nums text-ink">4.9</div>
          <div className="mt-1.5 flex gap-0.5 text-primary" aria-hidden>
            {Array.from({ length: 5 }, (_, i) => (
              <svg key={i} viewBox="0 0 24 24" className="bx-star size-3 fill-current" style={v({ "--i": i })}>
                <path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" />
              </svg>
            ))}
          </div>
        </div>
        <ul className="flex-1 space-y-1.5">
          {DIST.map((d, i) => (
            <li key={i} className="grid grid-cols-[10px_1fr] items-center gap-2 text-[10.5px] text-muted">
              {5 - i}
              <span className="bx-track h-1"><span className="bx-fill" style={v({ "--w": `${d}%`, "--i": i })} /></span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {["Google", "Yelp", "Reddit"].map((s) => (
          <span key={s} className="bx-src"><i className="bx-ok" aria-hidden />{s}</span>
        ))}
      </div>
    </Screen>
  );
}

const GRID = [3, 2, 1, 2, 1, 1, 4, 1, 2];

function Local() {
  return (
    <Screen title='"near me" rank grid' meta={<span className="bx-chip">#1 in 4 of 9</span>}>
      <div className="bx-map relative grid grid-cols-3 gap-1.5 p-1.5">
        {GRID.map((r, i) => (
          <span key={i} className={cn("bx-cell", r === 1 && "bx-cell-win")} style={v({ "--i": i })}>
            {r === 1 && <span className="bx-ping" aria-hidden />}#{r}
          </span>
        ))}
      </div>
    </Screen>
  );
}

const PTS = [22, 26, 24, 31, 35, 33, 41, 47, 52, 58, 63, 72];

function Reporting() {
  const w = 600, h = 140;
  const xy = PTS.map((p, i) => [(i / (PTS.length - 1)) * w, h - (p / 80) * h] as const);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const KPI = [
    { k: "Visibility score", v: "72", d: "+50 since Jan" },
    { k: "AI mentions", v: "1,284", d: "+212 this month" },
    { k: "Buyer prompts won", v: "38 / 60", d: "+9 this month" },
  ];
  return (
    <Screen title="Monthly report · ready for owners and GMs" meta={<span className="text-muted">Jan to Dec</span>}>
      <div className="grid gap-5 md:grid-cols-[1fr_260px]">
        <div className="bx-inset relative p-3">
          <svg viewBox={`0 0 ${w} ${h + 18}`} className="h-auto w-full" aria-hidden>
            <defs>
              <linearGradient id="bx-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#F55200" stopOpacity="0.22" />
                <stop offset="1" stopColor="#F55200" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((g) => (
              <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} className="bx-gridline" />
            ))}
            <path d={`${line} L${w} ${h} L0 ${h} Z`} fill="url(#bx-area)" className="bx-area" />
            <path d={line} pathLength={1} className="bx-line chart-draw" />
            <circle cx={xy.at(-1)![0] - 4} cy={xy.at(-1)![1] + 3} r="5" className="bx-dot" />
            {["Jan", "Mar", "May", "Jul", "Sep", "Nov"].map((m, i) => (
              <text key={m} x={(i * 2 / 11) * w + 4} y={h + 15} className="bx-axis">{m}</text>
            ))}
          </svg>
        </div>
        <ul className="grid gap-2.5">
          {KPI.map((k) => (
            <li key={k.k} className="bx-inset flex items-center justify-between px-4 py-3">
              <span className="text-[12px] text-muted">{k.k}</span>
              <span className="text-right">
                <span className="block font-display text-lg font-bold tabular-nums text-ink">{k.v}</span>
                <span className="block text-[10.5px] text-primary">{k.d}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}

const VISUALS: Record<string, () => React.ReactElement> = {
  "ai-visibility-tracker": Tracker,
  "competitor-intelligence": Competitors,
  "ai-content-engine": Content,
  "reviews-citations": Reviews,
  "local-ai-rankings": Local,
  reporting: Reporting,
};

export function FeatureBento() {
  return (
    <section className="section" aria-labelledby="features-title">
      <div className="container-site">
        <SectionHeader id="features-title" eyebrow="Features" title={<>Everything you need to <span className="text-gradient">win AI search</span></>} subtitle="Tracking, intelligence, content and reputation, working together on the signals AI engines actually use." />
        <ul className="grid gap-4 md:grid-cols-3">
          {features.map((f, i) => {
            const Visual = VISUALS[f.slug];
            return (
              <li key={f.slug} className={cn(i === 0 && "md:col-span-2", i === 5 && "md:col-span-3")} data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
                <TiltCard max={3} className="bento-card h-full rounded-[24px] p-6 md:p-7">
                  <Link href={`/features/${f.slug}`} className="group relative flex h-full flex-col">
                    <div className="flex items-start gap-4">
                      <FeatureIcon name={f.icon} size={44} />
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-semibold text-ink">{f.title}</h3>
                        <p className="mt-1 text-[14.5px] leading-relaxed text-text">{f.short}</p>
                      </div>
                    </div>
                    {Visual && <Visual />}
                    <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-primary">
                      Learn more <ArrowRight className="size-4 transition-transform group-hover/tilt:translate-x-1" />
                    </span>
                  </Link>
                </TiltCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
