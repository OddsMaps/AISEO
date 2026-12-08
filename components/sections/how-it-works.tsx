"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Search, Map, Wrench, TrendingUp } from "lucide-react";
import { howItWorks } from "@/lib/content/home";

const ICONS = [Search, Map, Wrench, TrendingUp];
const COLORS = ["var(--primary)", "var(--violet)", "var(--accent-yellow)", "var(--accent-green)"];

/** Timeline whose connecting line draws itself on scroll; each icon pops when the line reaches it. */
export function HowItWorksTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <ol ref={ref} className="relative mx-auto max-w-3xl">
      <div aria-hidden className="absolute bottom-6 left-[27px] top-6 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />
      <motion.div aria-hidden style={{ scaleY: progress }} className="absolute bottom-6 left-[27px] top-6 w-0.5 origin-top bg-[image:linear-gradient(180deg,#1a73e8,#8e44ef,#fbbc04,#34a853)] md:left-1/2 md:-translate-x-1/2" />
      {howItWorks.map((s, i) => (
        <Step key={s.title} i={i} title={s.title} body={s.body} progress={progress} />
      ))}
    </ol>
  );
}

function Step({ i, title, body, progress }: { i: number; title: string; body: string; progress: ReturnType<typeof useSpring> }) {
  const Icon = ICONS[i];
  const at = i / (howItWorks.length - 1 || 1);
  const scale = useTransform(progress, [Math.max(0, at - 0.15), at], [0.82, 1]);
  const glow = useTransform(progress, [Math.max(0, at - 0.15), at], [0, 0.35]);
  const right = i % 2 === 1;
  return (
    <li className={`relative grid grid-cols-[56px_1fr] gap-5 py-6 md:grid-cols-2 md:gap-16`}>
      <motion.span
        style={{ scale }}
        className="relative z-10 grid size-14 place-items-center rounded-[16px] border border-border bg-card shadow-e2 md:absolute md:left-1/2 md:top-6 md:-translate-x-1/2"
      >
        <motion.span style={{ opacity: glow, background: COLORS[i] }} className="absolute inset-0 -z-10 rounded-[16px] blur-md" />
        <Icon className="size-6" style={{ color: COLORS[i] }} strokeWidth={1.75} />
      </motion.span>
      <div className={right ? "md:col-start-2" : "md:pr-0 md:text-right"} data-reveal>
        <p className="tabular text-sm font-semibold" style={{ color: COLORS[i] }}>Step {i + 1}</p>
        <h3 className="h3 mt-1">{title}</h3>
        <p className="mt-2 text-text">{body}</p>
      </div>
    </li>
  );
}
