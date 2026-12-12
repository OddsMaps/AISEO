"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock, MapPin, TrendingUp } from "lucide-react";
import type { CaseStudy } from "@/lib/content/case-studies";
import { cn } from "@/lib/utils";

const ART = ["/art/silk-dark-1.webp", "/art/silk-dark-2.webp", "/art/silk-dark-3.webp"];

/** Glowing score line that spans the bottom of the card cover. */
function CoverChart({ data, id }: { data: number[]; id: string }) {
  const w = 400, h = 90;
  const pts = data.map((v, i) => [8 + (i / (data.length - 1)) * (w - 24), 6 + (h - 12) - ((v - 10) / 75) * (h - 12)] as const);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [lx, ly] = pts.at(-1)!;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="absolute inset-x-0 bottom-14 h-[34%] w-full" aria-hidden>
      <defs>
        <linearGradient id={`${id}-a`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#F55200" stopOpacity=".45" /><stop offset="1" stopColor="#F55200" stopOpacity="0" /></linearGradient>
        <linearGradient id={`${id}-l`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#ffb38a" stopOpacity=".4" /><stop offset="1" stopColor="#ffd2b8" /></linearGradient>
      </defs>
      <path d={`${d} L${w} ${h} L0 ${h} Z`} fill={`url(#${id}-a)`} />
      <path d={d} fill="none" stroke={`url(#${id}-l)`} strokeWidth="2.5" vectorEffect="non-scaling-stroke" className="cover-line" />
      <circle cx={lx} cy={ly} r="4" fill="#fff" className="cover-dot" />
    </svg>
  );
}

export function CaseStudiesGrid({ items }: { items: CaseStudy[] }) {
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
          {shown.map((c, i) => (
            <motion.li key={c.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}>
              <Link href={`/case-studies/${c.slug}`} data-cursor="Read" className="case-card group bento-card flex h-full flex-col overflow-hidden rounded-[28px] p-2">
                {/* Cover: dark silk, the score and a glowing climb */}
                <div className="forest relative isolate aspect-[16/11] overflow-hidden rounded-[22px]">
                  <Image src={ART[i % ART.length]} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="-z-10 object-cover opacity-80 transition-transform duration-[1400ms] ease-standard group-hover:scale-110" />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(20,18,18,.55),rgba(20,18,18,.15)_45%,rgba(20,18,18,.85))]" />
                  <div className="flex items-center justify-between p-4">
                    <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">{c.industry}</span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-[11px] text-white/80 backdrop-blur"><Clock className="size-3" aria-hidden />{c.timeframe}</span>
                  </div>
                  <div className="px-5">
                    <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/60">AI Visibility Score</p>
                    <p className="mt-1 flex items-baseline gap-2 font-display text-white">
                      <span className="text-lg font-semibold text-white/50 line-through decoration-1">{c.headline.from}</span>
                      <span className="text-[56px] font-bold leading-none tracking-tight [text-shadow:0_0_40px_rgba(245,82,0,.6)]">{c.headline.to}</span>
                    </p>
                  </div>
                  <CoverChart data={c.scoreSeries} id={`cv-${c.slug}`} />
                  <span className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-[11.5px] text-white backdrop-blur-md transition-transform duration-500 ease-standard group-hover:-translate-y-1">
                    <span className="rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-bold">{c.promptsWon[0].after}</span>
                    <span className="truncate">&ldquo;{c.promptsWon[0].prompt}&rdquo;</span>
                    <span className="ml-auto shrink-0 text-white/55">on ChatGPT</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
                  <h2 className="font-display text-[19px] font-semibold leading-snug text-ink">{c.title}</h2>
                  {(() => { const r = c.results.find((x) => x.prefix === "+") ?? c.results[0]; return (
                    <p className="mt-3 flex items-center gap-2 text-sm text-text">
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-primary-soft px-2 py-0.5 font-display text-[15px] font-bold text-primary"><TrendingUp className="size-3.5" aria-hidden />{r.prefix}{r.to}{r.suffix}</span>
                      {r.label}
                    </p>
                  ); })()}
                  <div className="mt-auto flex items-center justify-between border-t border-border pt-4 mt-5">
                    <span className="inline-flex items-center gap-1 text-xs text-muted"><MapPin className="size-3.5" aria-hidden />{c.city}</span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Read the story
                      <span className="grid size-7 place-items-center rounded-full bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:text-white"><ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:rotate-45" aria-hidden /></span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
