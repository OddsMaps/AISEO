"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/content/case-studies";
import { Sparkline } from "@/components/dashboard/charts";
import { cn } from "@/lib/utils";

export function ResultsGrid({ items }: { items: CaseStudy[] }) {
  const cats = ["All", ...Array.from(new Set(items.map((c) => c.industry)))];
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? items : items.filter((c) => c.industry === cat);
  return (
    <>
      <div role="group" aria-label="Filter by industry" className="mb-8 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn("relative h-9 rounded-full px-4 text-sm font-medium", cat === c ? "text-on-primary" : "border border-border bg-card text-text hover:text-ink")}>
            {cat === c && <motion.span layoutId="res-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((c) => (
            <motion.li key={c.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
              <Link href={`/results/${c.slug}`} className="group flex h-full flex-col rounded-[20px] border border-border bg-card p-6 shadow-e1 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-e3">
                <span className="w-fit rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary">{c.industry}</span>
                <h2 className="mt-4 font-display text-lg font-semibold leading-snug text-ink">{c.title}</h2>
                <div className="mt-4 flex items-end justify-between">
                  <span className="font-display text-3xl font-bold text-ink">{c.results[0].value}</span>
                  <Sparkline data={c.scoreSeries} color="var(--accent-green)" />
                </div>
                <span className="text-xs text-muted">{c.results[0].label}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-primary">Read case study <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
