"use client";
import { useEffect, useId, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";

/** Semicircle 0-100 gauge with the signature gradient arc and count-up. */
export function ScoreGauge({ score, size = 220, label, name = "AI Visibility Score" }: { score: number; size?: number; label?: string; name?: string }) {
  const id = useId();
  const reduce = useReducedMotion();
  const [animated, setShown] = useState(0);
  const shown = reduce ? score : animated;
  useEffect(() => {
    if (reduce) return;
    const c = animate(0, score, { duration: 1.6, ease: [0.2, 0, 0, 1], onUpdate: (v) => setShown(Math.round(v)) });
    return () => c.stop();
  }, [score, reduce]);

  const r = 80;
  const len = Math.PI * r;
  return (
    <div className="relative inline-block" style={{ width: size }} role="img" aria-label={`${name} ${score} out of 100${label ? `, ${label}` : ""}`}>
      <svg viewBox="0 0 200 112" className="w-full overflow-visible">
        <defs>
          <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#f55200" />
            <stop offset="50%" stopColor="#f55200" />
            <stop offset="100%" stopColor="#4d4848" />
          </linearGradient>
        </defs>
        <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="var(--border)" strokeWidth="14" strokeLinecap="round" />
        <motion.path
          d="M20 100 A80 80 0 0 1 180 100"
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={len}
          initial={{ strokeDashoffset: len }}
          animate={{ strokeDashoffset: len - (len * score) / 100 }}
          transition={{ duration: reduce ? 0 : 1.6, ease: [0.2, 0, 0, 1] }}
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
        <span className="tabular font-display text-5xl font-bold leading-none text-ink" style={{ fontSize: size * 0.22 }}>
          {shown}
        </span>
        {label && <span className="mt-1 text-sm font-medium text-red-text">{label}</span>}
      </div>
    </div>
  );
}
