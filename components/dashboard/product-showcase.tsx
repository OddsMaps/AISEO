"use client";
import { useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight, MessageSquareText, TrendingUp } from "lucide-react";
import { engines } from "@/lib/config";
import { citations, competitorBars, months, promptRows, shareOfVoice } from "@/lib/content/dashboard";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import { cn } from "@/lib/utils";
import { LineChart, Sparkline } from "./charts";

const TABS = ["Visibility", "Prompts", "Competitors", "Citations"] as const;
type Tab = (typeof TABS)[number];

export function ProductShowcase() {
  const [tab, setTab] = useState<Tab>("Visibility");
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-20, 50]);

  return (
    <div ref={ref} className="relative" data-reveal>
      {/* Floating metric cards */}
      <motion.div style={{ y: y1 }} className="absolute -left-6 top-24 z-10 hidden items-center gap-3 rounded-[16px] border border-border bg-card px-4 py-3 shadow-e3 xl:flex">
        <span className="grid size-9 place-items-center rounded-[10px] bg-green/15 text-green-text"><TrendingUp className="size-5" /></span>
        <span><span className="block font-display text-lg font-bold text-ink">+27%</span><span className="text-xs text-muted">visibility this month</span></span>
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute -right-6 bottom-24 z-10 hidden items-center gap-3 rounded-[16px] border border-border bg-card px-4 py-3 shadow-e3 xl:flex">
        <span className="grid size-9 place-items-center rounded-[10px] bg-primary-soft text-primary"><MessageSquareText className="size-5" /></span>
        <span><span className="block font-display text-lg font-bold text-ink">12 new</span><span className="text-xs text-muted">AI mentions</span></span>
      </motion.div>

      <div className="overflow-hidden rounded-[24px] border border-border bg-card shadow-e3">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
          <span className="size-3 rounded-full bg-red/60" />
          <span className="size-3 rounded-full bg-yellow/60" />
          <span className="size-3 rounded-full bg-green/60" />
          <span className="mx-auto hidden rounded-full bg-card px-4 py-1 text-xs text-muted sm:block">app.roarvisibility.com/dashboard</span>
        </div>
        {/* Tabs */}
        <div role="tablist" aria-label="Dashboard views" className="flex gap-1 overflow-x-auto border-b border-border px-3 pt-2">
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              id={`tab-${t}`}
              aria-selected={tab === t}
              aria-controls={`panel-${t}`}
              tabIndex={tab === t ? 0 : -1}
              onClick={() => setTab(t)}
              onKeyDown={(e) => {
                const i = TABS.indexOf(t);
                if (e.key === "ArrowRight") setTab(TABS[(i + 1) % TABS.length]);
                if (e.key === "ArrowLeft") setTab(TABS[(i - 1 + TABS.length) % TABS.length]);
              }}
              className={cn("relative whitespace-nowrap px-4 pb-3 pt-2 text-sm font-medium transition-colors", tab === t ? "text-primary" : "text-muted hover:text-ink")}
            >
              {t}
              {tab === t && <motion.span layoutId="dash-tab" className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            </button>
          ))}
        </div>
        {/* All panels stay in the DOM (crawlable); inactive ones are hidden visually */}
        <div className="p-4 sm:p-6">
          <Panel id="Visibility" active={tab}>
            <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
              <div className="rounded-[16px] border border-border p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-sans text-sm font-semibold text-ink">Share of AI voice</h3>
                  <ul className="flex flex-wrap gap-3 text-xs text-muted">
                    {shareOfVoice.map((s) => (
                      <li key={s.name} className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: s.color }} />{s.name}</li>
                    ))}
                  </ul>
                </div>
                <LineChart series={shareOfVoice} labels={months} />
              </div>
              <div className="grid gap-4">
                <Metric label="AI Visibility Score" value="71" delta="+49" data={[22, 28, 35, 41, 52, 60, 66, 71]} />
                <Metric label="Prompts won" value="38" delta="+19" data={[4, 7, 11, 15, 22, 27, 33, 38]} />
                <Metric label="Engines mentioning you" value="6/6" delta="+4" data={[2, 2, 3, 4, 4, 5, 6, 6]} />
              </div>
            </div>
          </Panel>
          <Panel id="Prompts" active={tab}>
            <div className="overflow-x-auto rounded-[16px] border border-border">
              <table className="w-full min-w-[640px] text-sm">
                <caption className="sr-only">Your rank for each buyer prompt by AI engine</caption>
                <thead className="bg-surface text-left text-xs text-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">Prompt</th>
                    {engines.map((e) => (
                      <th key={e} scope="col" className="px-2 py-3 text-center font-medium"><span className="inline-flex items-center gap-1"><EngineGlyph engine={e} />{e}</span></th>
                    ))}
                    <th scope="col" className="px-4 py-3 text-right font-medium">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {promptRows.map((r) => (
                    <tr key={r.prompt} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 text-left font-medium text-ink">&ldquo;{r.prompt}&rdquo;</th>
                      {r.ranks.map((rk, i) => (
                        <td key={i} className="px-2 py-3 text-center tabular">
                          {rk ? <span className={cn("inline-grid size-7 place-items-center rounded-full text-xs font-semibold", rk === 1 ? "bg-green/15 text-green-text" : rk <= 3 ? "bg-primary-soft text-primary" : "bg-surface text-muted")}>#{rk}</span> : <span className="text-muted">-</span>}
                        </td>
                      ))}
                      <td className="px-4 py-3 text-right">
                        <span className={cn("inline-flex items-center gap-0.5 text-xs font-semibold", r.trend > 0 ? "text-green-text" : "text-red-text")}>
                          {r.trend > 0 ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}{Math.abs(r.trend)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
          <Panel id="Competitors" active={tab}>
            <div className="rounded-[16px] border border-border p-5">
              <h3 className="mb-5 font-sans text-sm font-semibold text-ink">Share of recommendations, last 30 days</h3>
              <ul className="space-y-4">
                {competitorBars.map((c) => (
                  <li key={c.name} className="grid grid-cols-[150px_1fr_44px] items-center gap-3 text-sm sm:grid-cols-[200px_1fr_44px]">
                    <span className={cn("truncate", c.name === "You" ? "font-semibold text-ink" : "text-text")}>{c.name}</span>
                    <span className="h-3 overflow-hidden rounded-full bg-surface">
                      <motion.span className="block h-full rounded-full" style={{ background: c.color }} initial={{ width: 0 }} animate={{ width: tab === "Competitors" ? `${c.value * 2}%` : 0 }} transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }} />
                    </span>
                    <span className="tabular text-right font-medium text-ink">{c.value}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>
          <Panel id="Citations" active={tab}>
            <div className="overflow-x-auto rounded-[16px] border border-border">
              <table className="w-full min-w-[520px] text-sm">
                <caption className="sr-only">Sources AI engines use, and their status</caption>
                <thead className="bg-surface text-left text-xs text-muted">
                  <tr><th scope="col" className="px-4 py-3 font-medium">Source AI uses</th><th scope="col" className="px-4 py-3 font-medium">Type</th><th scope="col" className="px-4 py-3 font-medium">Status</th></tr>
                </thead>
                <tbody>
                  {citations.map((c) => (
                    <tr key={c.source} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 text-left font-medium text-ink">{c.source}</th>
                      <td className="px-4 py-3 text-text">{c.type}</td>
                      <td className="px-4 py-3">
                        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium", c.status === "Optimized" ? "bg-green/15 text-green-text" : c.status === "In progress" ? "bg-yellow/20 text-ink" : "bg-primary-soft text-primary")}>
                          <span className="size-1.5 rounded-full bg-current" />{c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Panel({ id, active, children }: { id: Tab; active: Tab; children: React.ReactNode }) {
  const on = id === active;
  return (
    <div role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} className={cn(on ? "animate-[fade-in_320ms_var(--ease-standard)]" : "sr-only")} tabIndex={0}>
      {children}
    </div>
  );
}

function Metric({ label, value, delta, data }: { label: string; value: string; delta: string; data: number[] }) {
  return (
    <div className="rounded-[16px] border border-border p-4">
      <p className="text-xs font-medium text-muted">{label}</p>
      <div className="mt-1 flex items-end justify-between gap-2">
        <span className="font-display text-3xl font-bold text-ink tabular">{value}</span>
        <Sparkline data={data} />
      </div>
      <span className="mt-1 inline-flex items-center gap-0.5 rounded-full bg-green/15 px-2 py-0.5 text-xs font-semibold text-green-text">
        <ArrowUpRight className="size-3" />{delta}
      </span>
    </div>
  );
}
