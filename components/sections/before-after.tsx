"use client";
import { useState } from "react";
import { ScoreGauge } from "@/components/hero/score-gauge";

/** Drag to compare the before/after AI Visibility Score. */
export function BeforeAfter({ before, after }: { before: number; after: number }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative select-none overflow-hidden rounded-[20px] border border-border bg-card">
      <div className="grid grid-cols-2">
        <div className="flex flex-col items-center gap-2 p-6">
          <span className="rounded-full bg-red/10 px-3 py-1 text-xs font-semibold text-red-text">Before</span>
          <ScoreGauge score={before} size={170} label="Low visibility" />
        </div>
        <div className="flex flex-col items-center gap-2 p-6">
          <span className="rounded-full bg-green/15 px-3 py-1 text-xs font-semibold text-green-text">After 6 months</span>
          <ScoreGauge score={after} size={170} />
        </div>
      </div>
      {/* Veil over the "after" side, moved by the slider */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 bg-card/85 backdrop-blur-[2px] transition-[width] duration-75" style={{ width: `${100 - pos}%` }} />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary shadow-[0_0_12px_var(--primary)]" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-sm text-on-primary shadow-e2">⇆</span>
      </div>
      <label className="sr-only" htmlFor="ba-range">Compare before and after</label>
      <input id="ba-range" type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
}
