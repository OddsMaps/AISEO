"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import type { CaseStudy } from "@/lib/content/case-studies";
import { cn } from "@/lib/utils";

function Mini({ data, id }: { data: number[]; id: string }) {
  const w = 120, h = 44;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - ((v - 10) / 70) * h] as const);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`-4 -6 ${w + 8} ${h + 10}`} className="h-12 w-[132px]" aria-hidden>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#F55200" stopOpacity=".25" /><stop offset="1" stopColor="#F55200" stopOpacity="0" /></linearGradient></defs>
      <path d={`${d} L${w} ${h} L0 ${h} Z`} fill={`url(#${id})`} />
      <path d={d} fill="none" stroke="#F55200" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts.at(-1)![0]} cy={pts.at(-1)![1]} r="3.5" fill="#F55200" />
    </svg>
  );
}

export function ResultsGrid({ items }: { items: CaseStudy[] }) {
  const cats = ["All industries", ...Array.from(new Set(items.map((c) => c.industry)))];
  const [cat, setCat] = useState(cats[0]);
  const shown = cat === cats[0] ? items : items.filter((c) => c.industry === cat);
  return (
    <>
      <div role="group" aria-label="Filter case studies by industry" className="mb-10 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn("relative h-10 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors", cat === c ? "text-on-primary" : "border border-border bg-card text-text hover:border-primary/40 hover:text-ink")}>
            {cat === c && <motion.span layoutId="res-pill" className="absolute inset-0 rounded-full bg-primary shadow-[0_8px_20px_-8px_rgba(245,82,0,.6)]" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((c) => (
            <motion.li key={c.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}>
              <Link href={`/results/${c.slug}`} className="case-card group bento-card flex h-full flex-col rounded-[24px] p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary">{c.industry}</span>
                  <span className="grid size-9 place-items-center rounded-full border border-border bg-card text-ink transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </div>
                <h2 className="mt-5 font-display text-[19px] font-semibold leading-snug text-ink">{c.title}</h2>
                <div className="mt-5 flex items-end justify-between gap-3 rounded-2xl border border-border bg-surface/60 p-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted">AI Visibility Score</p>
                    <p className="mt-1 flex items-baseline gap-1.5 font-display">
                      <span className="text-base font-semibold text-muted">{c.headline.from}</span>
                      <span className="text-muted">→</span>
                      <span className="text-3xl font-bold text-ink">{c.headline.to}</span>
                    </p>
                  </div>
                  <Mini data={c.scoreSeries} id={`m-${c.slug}`} />
                </div>
                {(() => { const r = c.results.find((x) => x.prefix === "+") ?? c.results[0]; return (
                  <p className="mt-4 text-sm text-text"><span className="font-semibold text-primary">{r.prefix}{r.to}{r.suffix}</span> {r.label}</p>
                ); })()}
                <div className="mt-auto flex items-center gap-4 pt-5 text-xs text-muted">
                  <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" aria-hidden />{c.city}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden />{c.timeframe}</span>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
