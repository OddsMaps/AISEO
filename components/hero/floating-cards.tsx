"use client";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { useEffect } from "react";
import { CheckCircle2, TrendingUp, Quote } from "lucide-react";
import { EngineGlyph } from "./engine-glyph";

/** Glassy "live AI" cards orbiting the hero with mouse parallax. Desktop only, decorative. */
export function FloatingCards() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const x1 = useTransform(sx, (v) => v * -18);
  const y1 = useTransform(sy, (v) => v * -14);
  const x2 = useTransform(sx, (v) => v * 22);
  const y2 = useTransform(sy, (v) => v * 16);
  const x3 = useTransform(sx, (v) => v * -10);
  const y3 = useTransform(sy, (v) => v * 20);

  useEffect(() => {
    if (reduce) return;
    const on = (e: PointerEvent) => {
      mx.set(e.clientX / innerWidth - 0.5);
      my.set(e.clientY / innerHeight - 0.5);
    };
    addEventListener("pointermove", on);
    return () => removeEventListener("pointermove", on);
  }, [mx, my, reduce]);

  const card = "absolute hidden items-center gap-3 rounded-[16px] border border-border/70 bg-card/75 px-4 py-3 shadow-e3 backdrop-blur-xl xl:flex";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-[1]">
      <motion.div style={{ x: x1, y: y1, "--d": 900 } as never} className={`${card} intro-pop left-[3%] top-[30%]`}>
        <div className="float-a flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-[10px] bg-green/15"><EngineGlyph engine="ChatGPT" className="size-5" /></span>
          <span className="text-left">
            <span className="block text-xs text-muted">ChatGPT recommends</span>
            <span className="flex items-center gap-1 text-sm font-semibold text-ink">Your business <CheckCircle2 className="size-4 text-green-text" /></span>
          </span>
        </div>
      </motion.div>
      <motion.div style={{ x: x2, y: y2, "--d": 1100 } as never} className={`${card} intro-pop right-[4%] top-[24%]`}>
        <div className="float-b flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-[10px] bg-primary-soft text-primary"><TrendingUp className="size-5" /></span>
          <span className="text-left">
            <span className="block text-xs text-muted">AI Visibility Score</span>
            <span className="font-display text-lg font-bold text-ink">22 → 71</span>
          </span>
        </div>
      </motion.div>
      <motion.div style={{ x: x3, y: y3, "--d": 1300 } as never} className={`${card} intro-pop right-[3%] top-[76%] max-w-[260px]`}>
        <div className="float-c flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-violet/15"><EngineGlyph engine="Perplexity" className="size-5" /></span>
          <span className="text-left text-xs leading-snug text-text">
            <Quote className="mb-1 size-3 text-muted" />
            &ldquo;…highly rated for natural results, and frequently recommended by locals.&rdquo;
          </span>
        </div>
      </motion.div>
      <motion.div style={{ x: x1, y: y3, "--d": 1500 } as never} className={`${card} intro-pop left-[3%] top-[78%]`}>
        <div className="float-b flex items-center gap-2">
          {(["Gemini", "Claude", "Copilot", "AI Overviews"] as const).map((e) => (
            <span key={e} className="grid size-8 place-items-center rounded-full bg-surface"><EngineGlyph engine={e} className="size-4" /></span>
          ))}
          <span className="pl-1 text-xs font-medium text-ink">6 engines live</span>
        </div>
      </motion.div>
    </div>
  );
}
