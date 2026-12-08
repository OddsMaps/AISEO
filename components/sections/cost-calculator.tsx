"use client";
import { useId, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent } from "motion/react";
import { useEffect } from "react";
import { CTAButton } from "@/components/funnel/cta-button";

function Slider({ label, value, min, max, step, onChange, format }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format: (v: number) => string }) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-medium text-ink">{label}</label>
        <span className="tabular font-display text-xl font-semibold text-ink">{format(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full accent-[var(--primary)]"
        style={{ background: `linear-gradient(90deg, var(--primary) ${pct}%, var(--border) ${pct}%)` }}
      />
    </div>
  );
}

const usd = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function CostCalculator() {
  const [searches, setSearches] = useState(4000);
  const [value, setValue] = useState(1500);
  // Assumptions (shown below): 20% of these searches happen in AI answers; 3% would become customers; you're missing ~70% of those.
  const estimate = Math.round(searches * 0.2 * 0.03 * 0.7 * value);
  const mv = useMotionValue(estimate);
  const [shown, setShown] = useState(estimate);
  useMotionValueEvent(mv, "change", (v) => setShown(Math.round(v)));
  useEffect(() => {
    const c = animate(mv, estimate, { duration: 0.5, ease: [0.2, 0, 0, 1] });
    return () => c.stop();
  }, [estimate, mv]);

  return (
    <div className="grid overflow-hidden rounded-[24px] border border-border bg-card shadow-e2 md:grid-cols-2">
      <div className="space-y-8 p-6 sm:p-8">
        <Slider label="Monthly searches in your market" value={searches} min={500} max={50000} step={500} onChange={setSearches} format={(v) => v.toLocaleString("en-US")} />
        <Slider label="Average customer value" value={value} min={100} max={50000} step={100} onChange={setValue} format={usd} />
        <p className="text-xs leading-relaxed text-muted">
          Estimate only. Assumes 20% of searches happen in AI answers, 3% convert, and you&apos;re missing about 70% of those today. Your real numbers come from your free review.
        </p>
      </div>
      <div className="noise relative flex flex-col items-start justify-center gap-4 overflow-hidden bg-primary-soft p-6 sm:p-8">
        <p className="text-sm font-medium text-muted">Estimated revenue going to competitors each month</p>
        <motion.p className="tabular font-display text-5xl font-bold text-ink sm:text-6xl" aria-live="polite">
          {usd(shown)}
        </motion.p>
        <p className="text-sm text-text">That&apos;s {usd(shown * 12)} a year in customers AI sends somewhere else.</p>
        <CTAButton source="calculator" className="mt-2" />
      </div>
    </div>
  );
}
