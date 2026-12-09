"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Check, Loader2, Lock, Mail, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFunnel } from "@/components/funnel/funnel-context";
import { scanDomain, type ScanResult } from "@/lib/scan";
import { competitorsFor, detectIndustry } from "@/lib/scan/mock";
import { track } from "@/lib/analytics";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { SearchBar } from "./search-bar";
import { EngineStrip } from "./engine-strip";
import { FaviconPreview } from "./favicon-preview";
import { ScoreGauge } from "./score-gauge";
import { EngineGlyph } from "./engine-glyph";

const STEPS = [
  "Reading your website…",
  "Asking ChatGPT 25 buyer questions…",
  "Checking Gemini…",
  "Checking Perplexity…",
  "Checking Google AI Overviews…",
  "Comparing you to local competitors…",
  "Calculating your AI Visibility Score…",
];
const STEP_MS = 1000;

type Phase = { kind: "idle" } | { kind: "scanning"; domain: string } | { kind: "result"; result: ScanResult };

export function HeroScanner({ source = "hero", showEngines = true }: { source?: string; showEngines?: boolean }) {
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const { setLastScan } = useFunnel();

  function start(domain: string) {
    setPhase({ kind: "scanning", domain });
    track("scan_started", { domain, source });
  }

  return (
    <LayoutGroup>
      <AnimatePresence mode="wait" initial={false}>
        {phase.kind === "idle" && (
          <motion.div
            key="idle"
            className="flex w-full flex-col items-center"
            exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2 } }}
          >
            <SearchBar onScan={start} />
            {showEngines && (
              <div className="mt-6">
                <EngineStrip />
              </div>
            )}
          </motion.div>
        )}
        {phase.kind === "scanning" && (
          <ScanPanel
            key="scan"
            domain={phase.domain}
            onDone={(result) => {
              setLastScan(result);
              track("scan_completed", { domain: result.domain, score: result.score, source });
              setPhase({ kind: "result", result });
            }}
            onError={() => setPhase({ kind: "idle" })}
          />
        )}
        {phase.kind === "result" && (
          <ResultsCard key="result" result={phase.result} source={source} onReset={() => setPhase({ kind: "idle" })} />
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}

/* ------------------------------------------------------------------ */

function PanelHeader({ domain, children }: { domain: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-border px-5 py-4 sm:px-6">
      <motion.span layoutId="scan-favicon">
        <FaviconPreview domain={domain} size={28} />
      </motion.span>
      <motion.span layoutId="scan-domain" className="truncate font-medium text-ink">
        {domain}
      </motion.span>
      <div className="ml-auto flex items-center gap-2">{children}</div>
    </div>
  );
}

const panelMotion = {
  initial: { opacity: 0, y: 16, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
  transition: { type: "spring" as const, stiffness: 120, damping: 20 },
};

function useScrollIntoView() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < 80 || r.top > window.innerHeight * 0.55) {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: window.scrollY + r.top - 96, behavior: reduce ? "auto" : "smooth" });
    }
  }, []);
  return ref;
}

function ScanPanel({ domain, onDone, onError }: { domain: string; onDone: (r: ScanResult) => void; onError: () => void }) {
  const reduce = useReducedMotion();
  const panelRef = useScrollIntoView();
  const [step, setStep] = useState(0);
  const [skipped, setSkipped] = useState(false);
  const resultRef = useRef<ScanResult | null>(null);
  const doneRef = useRef(false);
  const cbs = useRef({ onDone, onError });
  useEffect(() => {
    cbs.current = { onDone, onError };
  });

  useEffect(() => {
    scanDomain(domain)
      .then((r) => (resultRef.current = r))
      .catch(() => cbs.current.onError());
  }, [domain]);

  useEffect(() => {
    const ms = reduce ? 250 : STEP_MS;
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length)), ms);
    return () => clearInterval(t);
  }, [reduce]);

  useEffect(() => {
    if ((step >= STEPS.length || skipped) && !doneRef.current) {
      const finish = () => {
        if (resultRef.current) {
          doneRef.current = true;
          cbs.current.onDone(resultRef.current);
        } else setTimeout(finish, 150);
      };
      finish();
    }
  }, [step, skipped]);

  const pct = Math.min(1, step / STEPS.length);
  const engineDone = Math.max(0, Math.min(6, step - 1));
  const r = 34;
  const c = 2 * Math.PI * r;

  return (
    <motion.div ref={panelRef} {...panelMotion} className="w-full max-w-[860px] overflow-hidden rounded-[24px] border border-border bg-card text-left shadow-e3">
      <PanelHeader domain={domain}>
        <button type="button" onClick={() => setSkipped(true)} className="link-underline text-sm text-muted hover:text-ink">
          Skip
        </button>
      </PanelHeader>
      <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="mb-5 flex items-center gap-4">
            <svg viewBox="0 0 80 80" className="size-20 -rotate-90" aria-hidden>
              <circle cx="40" cy="40" r={r} fill="none" stroke="var(--border)" strokeWidth="6" />
              <motion.circle
                cx="40"
                cy="40"
                r={r}
                fill="none"
                stroke="var(--primary)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={c}
                animate={{ strokeDashoffset: c - c * pct }}
                transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
              />
            </svg>
            <div>
              <p className="tabular font-display text-3xl font-bold text-ink">{Math.round(pct * 100)}%</p>
              <p className="text-sm text-muted">Asking AI nicely…</p>
            </div>
          </div>
          <ol className="space-y-2.5" aria-live="polite">
            {STEPS.map((label, i) => {
              const state = i < step ? "done" : i === step ? "active" : "todo";
              return (
                <li key={label} className={cn("flex items-center gap-3 text-[15px] transition-colors", state === "todo" ? "text-muted/60" : "text-ink")}>
                  <span className="grid size-5 place-items-center">
                    {state === "done" ? (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 20 }} className="grid size-5 place-items-center rounded-full bg-green text-white">
                        <Check className="size-3" strokeWidth={3} />
                      </motion.span>
                    ) : state === "active" ? (
                      <Loader2 className="size-4 animate-spin text-primary" />
                    ) : (
                      <span className="size-2 rounded-full bg-border" />
                    )}
                  </span>
                  {label}
                </li>
              );
            })}
          </ol>
        </div>
        <MockAnswer domain={domain} />
      </div>
      <div className="border-t border-border px-5 py-4 sm:px-6">
        <EngineStrip done={engineDone} />
      </div>
    </motion.div>
  );
}

function buildAnswer(domain: string): { t: string; comp?: boolean }[] {
  const [a, b, c] = competitorsFor(detectIndustry(domain));
  return [
    { t: "Based on reviews and local mentions, the top options near you are " },
    { t: a, comp: true },
    { t: ", " },
    { t: b, comp: true },
    { t: " and " },
    { t: c ?? a, comp: true },
    { t: ". All three have strong ratings and are frequently recommended for…" },
  ];
}

function MockAnswer({ domain }: { domain: string }) {
  const reduce = useReducedMotion();
  const ANSWER = useMemo(() => buildAnswer(domain), [domain]);
  const total = ANSWER.reduce((n, p) => n + p.t.length, 0);
  const [n, setN] = useState(reduce ? total : 0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setN((x) => (x >= total ? x : x + 2)), 28);
    return () => clearInterval(t);
  }, [reduce, total]);

  const starts = ANSWER.reduce<number[]>((acc, p, i) => [...acc, i === 0 ? 0 : acc[i - 1] + ANSWER[i - 1].t.length], []);
  return (
    <div className="rounded-[20px] border border-border bg-surface p-4" aria-label="Example AI answer">
      <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted">
        <EngineGlyph engine="ChatGPT" />
        AI answer preview
      </div>
      <p className="mb-3 ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-primary px-3 py-2 text-sm text-on-primary">
        Who&apos;s the best in my area?
      </p>
      <p className="text-[15px] leading-relaxed text-text">
        {ANSWER.map((p, i) => {
          const shown = p.t.slice(0, Math.max(0, n - starts[i]));
          if (!shown) return null;
          return p.comp ? (
            <mark key={i} className="rounded bg-red/15 px-0.5 font-medium text-red-text">
              {shown}
            </mark>
          ) : (
            <span key={i}>{shown}</span>
          );
        })}
        {n < total && <span className="caret ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-ink" />}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function barColor(v: number) {
  return v < 30 ? "bg-red" : v < 55 ? "bg-yellow" : "bg-green";
}

function ResultsCard({ result, source, onReset }: { result: ScanResult; source: string; onReset: () => void }) {
  const { open } = useFunnel();
  return (
    <motion.div {...panelMotion} className="w-full max-w-[860px] overflow-hidden rounded-[24px] border border-border bg-card text-left shadow-e3">
      <PanelHeader domain={result.domain}>
        <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary">{result.industry}</span>
        <button type="button" onClick={onReset} aria-label="Scan another website" className="rounded-full p-1.5 text-muted hover:bg-surface hover:text-ink">
          <RotateCcw className="size-4" />
        </button>
      </PanelHeader>

      <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center justify-center gap-2 md:pr-6 md:border-r md:border-border">
          <p className="text-sm font-medium text-muted">AI Visibility Score</p>
          <ScoreGauge score={result.score} label={result.label} />
          <p className="max-w-[220px] text-center text-xs text-muted">Preview estimate. Your full review covers 100+ buyer prompts.</p>
        </div>

        <div className="space-y-2.5">
          <p className="text-sm font-medium text-ink">Visibility by AI engine</p>
          {result.engines.map((e, i) => (
            <div key={e.engine} className="grid grid-cols-[110px_1fr_36px] items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 text-text">
                <EngineGlyph engine={e.engine} />
                {e.engine}
              </span>
              <span className="h-2 overflow-hidden rounded-full bg-surface">
                <motion.span
                  className={cn("block h-full rounded-full", barColor(e.score))}
                  initial={{ width: 0 }}
                  animate={{ width: `${e.score}%` }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.8, ease: [0.2, 0, 0, 1] }}
                />
              </span>
              <span className="tabular text-right font-medium text-ink">{e.score}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 border-t border-border p-5 sm:p-6 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-medium text-ink">Who AI recommends instead</p>
          <ul className="space-y-2">
            {result.competitors.map((c, i) => (
              <li key={c.name} className="relative flex items-center justify-between rounded-xl border border-border px-3 py-2 text-sm">
                <span className={cn("font-medium text-ink", i === 0 ? "[mask-image:linear-gradient(90deg,#000_55%,transparent)]" : "select-none blur-[5px]")} aria-hidden={i > 0}>
                  {c.name}
                </span>
                {i === 0 ? (
                  <span className="tabular text-red-text">{c.mentions} mentions</span>
                ) : (
                  <Lock className="size-4 text-muted" aria-label="Locked" />
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-ink">Prompts you&apos;re missing</p>
          <ul className="space-y-2">
            {result.missingPrompts.map((p) => (
              <li key={p} className="rounded-xl bg-surface px-3 py-2 text-sm text-text">
                &ldquo;{p}&rdquo;
              </li>
            ))}
            <li className="flex items-center gap-2 rounded-xl border border-dashed border-border px-3 py-2 text-sm text-muted">
              <Lock className="size-3.5" /> +{result.totalMissingPrompts - result.missingPrompts.length} more
            </li>
          </ul>
        </div>
      </div>

      <div className="relative flex flex-col items-center gap-3 overflow-hidden border-t border-border bg-primary-soft/60 p-6 text-center">
        <p className="font-display text-xl font-semibold text-ink">Unlock your full report + a custom plan to fix it</p>
        <Button variant="glow" size="lg" arrow onClick={() => open({ sourceSection: `${source}-results`, domain: result.domain, scanResult: result })}>
          {siteConfig.cta.long}
        </Button>
        <button
          type="button"
          onClick={() => open({ sourceSection: `${source}-email-report`, domain: result.domain, scanResult: result })}
          className="link-underline inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
        >
          <Mail className="size-3.5" /> Email me the report instead
        </button>
        <p className="text-xs text-muted">{siteConfig.trustLine}</p>
      </div>
    </motion.div>
  );
}
