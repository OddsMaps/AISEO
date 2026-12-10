"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Check, ExternalLink, Loader2, Mail, MapPin, RotateCcw, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFunnel } from "@/components/funnel/funnel-context";
import { scanDomain, type Competitor, type ScanResult } from "@/lib/scan";
import { track } from "@/lib/analytics";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { SearchBar } from "./search-bar";
import { EngineStrip } from "./engine-strip";
import { FaviconPreview } from "./favicon-preview";
import { ScoreGauge } from "./score-gauge";

const STEPS = [
  "Reading your website…",
  "Finding your Google Business Profile…",
  "Checking reviews, photos and hours…",
  "Finding businesses in your category nearby…",
  "Ranking who is the biggest threat…",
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
              track("scan_completed", { domain: result.domain, score: result.score, status: result.status, source });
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
    if (step >= STEPS.length && !doneRef.current) {
      const finish = () => {
        if (resultRef.current) {
          doneRef.current = true;
          cbs.current.onDone(resultRef.current);
        } else setTimeout(finish, 150);
      };
      finish();
    }
  }, [step]);

  const pct = Math.min(1, step / STEPS.length);
  const r = 34;
  const c = 2 * Math.PI * r;

  return (
    <motion.div ref={panelRef} {...panelMotion} className="w-full max-w-[860px] overflow-hidden rounded-[24px] border border-border bg-card text-left shadow-e3">
      <PanelHeader domain={domain} />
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
              <p className="text-sm text-muted">Checking live Google data…</p>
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
        <AuditPreview />
      </div>
    </motion.div>
  );
}

function AuditPreview() {
  const items = [
    { icon: MapPin, title: "Your Google Business Profile", body: "Rating, reviews, photos, hours, phone and website, straight from Google." },
    { icon: Star, title: "Your real competitors", body: "Businesses in your exact Google category near you, not guesses." },
    { icon: Check, title: "Who is a threat", body: "Ranked by reviews, rating and distance, so you know who to beat first." },
  ];
  return (
    <div className="rounded-[20px] border border-border bg-surface p-4">
      <p className="mb-3 text-xs font-medium text-muted">What this free audit checks</p>
      <ul className="space-y-3">
        {items.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex gap-3">
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
              <Icon className="size-3.5" aria-hidden />
            </span>
            <span>
              <span className="block text-sm font-medium text-ink">{title}</span>
              <span className="block text-sm text-text">{body}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const THREAT_STYLE: Record<Competitor["threat"], string> = {
  High: "bg-primary text-on-primary",
  Medium: "bg-primary-soft text-primary",
  Low: "bg-surface text-muted",
};

const miles = (km: number) => {
  const mi = km * 0.621371;
  return mi < 10 ? `${mi.toFixed(1)} mi` : `${Math.round(mi)} mi`;
};

function Stars({ rating, reviews }: { rating: number | null; reviews: number }) {
  return (
    <span className="tabular inline-flex items-center gap-1 text-sm text-text">
      <Star className="size-3.5 fill-primary text-primary" aria-hidden />
      {rating != null ? rating.toFixed(1) : "No rating"}
      <span className="text-muted">· {reviews.toLocaleString("en-US")} reviews</span>
    </span>
  );
}

function ResultsCard({ result, source, onReset }: { result: ScanResult; source: string; onReset: () => void }) {
  const { open } = useFunnel();
  const b = result.business;
  const top = result.competitors[0];

  return (
    <motion.div {...panelMotion} className="w-full max-w-[860px] overflow-hidden rounded-[24px] border border-border bg-card text-left shadow-e3">
      <PanelHeader domain={result.domain}>
        {b?.category && <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary">{b.category}</span>}
        <button type="button" onClick={onReset} aria-label="Scan another website" className="rounded-full p-1.5 text-muted hover:bg-surface hover:text-ink">
          <RotateCcw className="size-4" />
        </button>
      </PanelHeader>

      {result.status === "ok" && b ? (
        <>
          <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[auto_1fr]">
            <div className="flex flex-col items-center justify-center gap-2 md:border-r md:border-border md:pr-6">
              <p className="text-sm font-medium text-muted">Google profile score</p>
              <ScoreGauge score={result.score} label={result.label} name="Google profile score" />
              <p className="max-w-[230px] text-center font-medium text-ink">{b.name}</p>
              <Stars rating={b.rating} reviews={b.reviews} />
              {b.mapsUrl && (
                <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 text-xs text-muted hover:text-ink">
                  View on Google Maps <ExternalLink className="size-3" aria-hidden />
                </a>
              )}
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-ink">Profile checks</p>
              <ul className="divide-y divide-border rounded-2xl border border-border">
                {result.checks.map((c) => (
                  <li key={c.id} className="flex items-center gap-3 px-3 py-2.5 text-sm">
                    <span className={cn("grid size-5 shrink-0 place-items-center rounded-full", c.pass ? "bg-green text-white" : "bg-primary-soft text-primary")}>
                      {c.pass ? <Check className="size-3" strokeWidth={3} aria-label="Pass" /> : <X className="size-3" strokeWidth={3} aria-label="Needs fixing" />}
                    </span>
                    <span className="font-medium text-ink">{c.label}</span>
                    <span className="ml-auto text-right text-muted">{c.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-border p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-ink">Your real competition</p>
              <p className="text-xs text-muted">
                {result.competitorsFound > 0
                  ? `${result.competitorsFound} ${b.category ? b.category.toLowerCase() : "similar"} ${result.competitorsFound === 1 ? "business" : "businesses"} nearby on Google. Top threats shown.`
                  : "No same-category businesses found nearby."}
              </p>
            </div>
            {result.competitors.length > 0 && (
              <ol className="space-y-2">
                {result.competitors.map((c, i) => (
                  <li key={`${c.name}-${i}`} className={cn("rounded-2xl border px-4 py-3", i === 0 && c.threat !== "Low" ? "border-primary/40 bg-primary-soft/40" : "border-border")}>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="tabular text-sm text-muted">{i + 1}</span>
                      {c.mapsUrl ? (
                        <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline font-medium text-ink">
                          {c.name}
                        </a>
                      ) : (
                        <span className="font-medium text-ink">{c.name}</span>
                      )}
                      {i === 0 && c.threat !== "Low" && <span className="text-xs font-semibold uppercase tracking-wide text-primary">Biggest threat</span>}
                      <span className={cn("ml-auto rounded-full px-2.5 py-0.5 text-xs font-medium", THREAT_STYLE[c.threat])}>{c.threat} threat</span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 pl-5">
                      <Stars rating={c.rating} reviews={c.reviews} />
                      <span className="text-sm text-muted">{miles(c.distanceKm)}</span>
                    </div>
                    <p className="mt-1 pl-5 text-sm text-text">{c.reason}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center gap-2 p-8 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-primary-soft text-primary">
            <MapPin className="size-5" aria-hidden />
          </span>
          {result.status === "no_profile" ? (
            <>
              <p className="font-display text-xl font-semibold text-ink">No Google Business Profile links to {result.domain}</p>
              <p className="prose-width text-text">
                Google Maps and AI assistants lean on that profile to recommend local businesses. Without one, or without your website on it, nearby competitors get picked first.
              </p>
            </>
          ) : (
            <>
              <p className="font-display text-xl font-semibold text-ink">Our live profile check is busy right now</p>
              <p className="prose-width text-text">Try again in a little while, or book a free review and we will run the full audit for you.</p>
            </>
          )}
        </div>
      )}

      <div className="relative flex flex-col items-center gap-3 overflow-hidden border-t border-border bg-primary-soft/60 p-6 text-center">
        <p className="font-display text-xl font-semibold text-ink">
          {top && top.threat !== "Low" ? `Get a custom plan to outrank ${top.name}` : "Get a custom plan to win more local customers"}
        </p>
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
