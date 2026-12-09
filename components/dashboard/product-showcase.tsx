"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, ChevronDown, LineChart as LineIcon, Link2, MessageSquareText, MousePointerClick, TrendingUp, Users } from "lucide-react";
import { engines } from "@/lib/config";
import { citations, competitorBars, months, promptRows, shareOfVoice } from "@/lib/content/dashboard";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import { cn } from "@/lib/utils";
import { LineChart, Sparkline } from "./charts";

const TABS = ["Visibility", "Prompts", "Competitors", "Citations"] as const;
type Tab = (typeof TABS)[number];
const TAB_ICON = { Visibility: LineIcon, Prompts: MessageSquareText, Competitors: Users, Citations: Link2 } as const;
const TAB_BADGE: Partial<Record<Tab, string>> = { Prompts: "60", Citations: "4" };
const CYCLE_MS = 6000;

export function ProductShowcase() {
  const [tab, setTabState] = useState<Tab>("Visibility");
  const [touched, setTouched] = useState(false);
  const [hover, setHover] = useState(false);
  const [seenPrompts, setSeenPrompts] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.35 });
  const auto = !touched && !reduce && inView && !hover;
  const setTab = (t: Tab) => { setTouched(true); setTabState(t); if (t === "Prompts") setSeenPrompts(true); };

  // Gently tour the views until the visitor clicks one
  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setTabState((cur) => TABS[(TABS.indexOf(cur) + 1) % TABS.length]), CYCLE_MS);
    return () => clearTimeout(id);
  }, [auto, tab]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-20, 50]);

  return (
    <div ref={ref} className="relative" data-reveal>
      {/* Floating metric cards */}
      <motion.div style={{ y: y1 }} className="absolute -left-8 -bottom-16 z-10 hidden items-center gap-3 rounded-[16px] border border-border bg-card px-4 py-3 shadow-e3 xl:flex">
        <span className="grid size-9 place-items-center rounded-[10px] bg-green/15 text-green-text"><TrendingUp className="size-5" /></span>
        <span><span className="block font-display text-lg font-bold text-ink">+27%</span><span className="text-xs text-muted">visibility this month</span></span>
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute -right-8 -top-7 z-10 hidden items-center gap-3 rounded-[16px] border border-border bg-card px-4 py-3 shadow-e3 xl:flex">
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
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-3 py-3 sm:px-4" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <div role="tablist" aria-label="Dashboard views" className="dash-tabs flex gap-1 overflow-x-auto">
            {TABS.map((t) => {
              const Icon = TAB_ICON[t];
              const on = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  id={`tab-${t}`}
                  aria-selected={on}
                  aria-controls={`panel-${t}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setTab(t)}
                  onKeyDown={(e) => {
                    const i = TABS.indexOf(t);
                    if (e.key === "ArrowRight") setTab(TABS[(i + 1) % TABS.length]);
                    if (e.key === "ArrowLeft") setTab(TABS[(i - 1 + TABS.length) % TABS.length]);
                  }}
                  className={cn("dash-tab group relative flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors", on ? "text-ink" : "text-muted hover:text-ink")}
                >
                  {on && (
                    <motion.span layoutId="dash-tab" className="dash-pill absolute inset-0 rounded-full" transition={{ type: "spring", stiffness: 420, damping: 34 }}>
                      {auto && <span key={tab} className="dash-progress" style={{ animationDuration: `${CYCLE_MS}ms` }} />}
                    </motion.span>
                  )}
                  <Icon className={cn("relative size-4 transition-colors", on ? "text-primary" : "text-muted group-hover:text-ink")} aria-hidden />
                  <span className="relative">{t}</span>
                  {TAB_BADGE[t] && <span className={cn("relative rounded-full px-1.5 text-[10.5px] font-semibold tabular", on ? "bg-primary text-white" : "bg-white/10 text-muted")}>{TAB_BADGE[t]}</span>}
                  {t === "Prompts" && !seenPrompts && !on && <span className="dash-ping absolute right-1 top-1 size-2 rounded-full bg-primary" aria-hidden />}
                </button>
              );
            })}
          </div>
          <span className="hidden items-center gap-1.5 text-xs text-muted md:inline-flex">
            <MousePointerClick className="size-3.5 text-primary" aria-hidden /> Click a view to explore
          </span>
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
            <PromptsView />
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

const FILTERS = ["All prompts", "Winning", "Needs work"] as const;
type Filter = (typeof FILTERS)[number];
const best = (r: (typeof promptRows)[number]) => Math.min(...r.ranks.filter((x): x is number => x != null));

function PromptsView() {
  const [filter, setFilter] = useState<Filter>("All prompts");
  const [open, setOpen] = useState<string | null>(promptRows[0].prompt);
  const rows = promptRows.filter((r) => (filter === "All prompts" ? true : filter === "Winning" ? best(r) === 1 : best(r) > 1));
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5" role="group" aria-label="Filter prompts">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={cn("cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors", filter === f ? "border-primary/50 bg-primary/15 text-primary" : "border-border text-muted hover:border-muted hover:text-ink")}>
              {f}
            </button>
          ))}
        </div>
        <span className="text-xs text-muted">Showing {rows.length} of 60 tracked prompts</span>
      </div>
      <div className="overflow-x-auto rounded-[16px] border border-border">
        <table className="w-full min-w-[680px] text-sm">
          <caption className="sr-only">Your rank for each buyer prompt by AI engine. Select a prompt to see what AI says.</caption>
          <thead className="bg-surface text-left text-xs text-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Prompt</th>
              {engines.map((e) => (
                <th key={e} scope="col" className="px-2 py-3 text-center font-medium"><span className="inline-flex items-center gap-1"><EngineGlyph engine={e} /><span className="hidden lg:inline">{e}</span></span></th>
              ))}
              <th scope="col" className="px-4 py-3 text-right font-medium">Trend</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const isOpen = open === r.prompt;
              return (
                <PromptRow key={r.prompt} r={r} isOpen={isOpen} onToggle={() => setOpen(isOpen ? null : r.prompt)} />
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PromptRow({ r, isOpen, onToggle }: { r: (typeof promptRows)[number]; isOpen: boolean; onToggle: () => void }) {
  const parts = r.answer.split("Glow Medspa");
  return (
    <>
      <tr className={cn("prompt-row cursor-pointer border-t border-border transition-colors", isOpen && "is-open")} onClick={onToggle}>
        <th scope="row" className="px-4 py-3 text-left font-medium text-ink">
          <button type="button" aria-expanded={isOpen} onClick={(e) => { e.stopPropagation(); onToggle(); }} className="flex cursor-pointer items-center gap-2 text-left">
            <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform duration-300", isOpen && "rotate-180 text-primary")} aria-hidden />
            &ldquo;{r.prompt}&rdquo;
            <span className="rounded-full border border-border px-1.5 text-[10px] font-medium text-muted">{r.volume}</span>
          </button>
        </th>
        {r.ranks.map((rk, i) => (
          <td key={i} className="px-2 py-3 text-center tabular">
            {rk ? <span className={cn("rank-chip inline-grid size-7 place-items-center rounded-full text-xs font-semibold", rk === 1 ? "bg-primary text-white" : rk <= 3 ? "bg-primary-soft text-primary" : "bg-surface text-muted")}>#{rk}</span> : <span className="text-muted">-</span>}
          </td>
        ))}
        <td className="px-4 py-3 text-right">
          <span className={cn("inline-flex items-center gap-0.5 text-xs font-semibold", r.trend > 0 ? "text-primary" : "text-muted")}>
            {r.trend > 0 ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}{Math.abs(r.trend)}
          </span>
        </td>
      </tr>
      <tr className="border-0">
        <td colSpan={engines.length + 2} className="p-0">
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32, ease: [0.2, 0, 0, 1] }} className="overflow-hidden">
                <div className="mx-4 mb-4 flex gap-3 rounded-xl border border-primary/25 bg-primary/[0.06] p-3.5">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-border bg-card"><EngineGlyph engine="ChatGPT" /></span>
                  <div className="text-[13px] leading-relaxed text-text">
                    <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-muted">What ChatGPT answers</p>
                    <p>
                      {parts.map((p, i) => (
                        <span key={i}>{p}{i < parts.length - 1 && <mark className="rounded bg-primary/20 px-1 font-semibold text-ink">Glow Medspa</mark>}</span>
                      ))}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </td>
      </tr>
    </>
  );
}
