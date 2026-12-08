"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import type { Post } from "@/lib/content/blog";
import { cn } from "@/lib/utils";

export function BlogGrid({ posts, categories }: { posts: Post[]; categories: readonly string[] }) {
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  return (
    <>
      <div role="group" aria-label="Filter by category" className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn("relative h-9 rounded-full px-4 text-sm font-medium transition-colors", cat === c ? "text-on-primary" : "border border-border bg-card text-text hover:text-ink")}>
            {cat === c && <motion.span layoutId="blog-pill" className="absolute inset-0 -z-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.li key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-card shadow-e1 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-e3">
                <div aria-hidden className="relative h-36 overflow-hidden bg-primary-soft">
                  <div className="absolute inset-0 bg-[image:var(--gradient)] opacity-20 transition-transform duration-500 group-hover:scale-110" />
                  <span className="absolute bottom-3 left-4 rounded-full bg-card/90 px-2.5 py-0.5 text-xs font-medium text-ink">{p.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-semibold leading-snug text-ink">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-text">{p.description}</p>
                  <p className="mt-auto pt-4 text-xs text-muted">{p.readMinutes} min read</p>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
