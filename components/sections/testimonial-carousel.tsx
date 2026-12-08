"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Star, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

interface T { name: string; role: string; business: string; rating: number; quote: string }

export function TestimonialCarousel({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n: number) => {
    setDir(n > i || (i === items.length - 1 && n === 0) ? 1 : -1);
    setI((n + items.length) % items.length);
  }, [i, items.length]);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(i + 1), 6000);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  const t = items[i];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} className="relative" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="relative min-h-[260px] overflow-hidden rounded-[20px] border border-border bg-card p-6 shadow-e2 sm:p-8">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.figure
            key={i}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.32, ease: [0.2, 0, 0, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => (info.offset.x < -60 ? go(i + 1) : info.offset.x > 60 ? go(i - 1) : null)}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
          >
            <div className="flex text-yellow" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }, (_, k) => <Star key={k} className="size-4 fill-current" aria-hidden />)}
            </div>
            <blockquote className="mt-4 font-display text-xl font-medium leading-snug text-ink sm:text-2xl">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-primary-soft text-primary"><UserRound className="size-5" /></span>
              <span>
                <span className="block font-semibold text-ink">{t.name}</span>
                <span className="text-sm text-muted">{t.role}, {t.business}</span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-1.5">
          {items.map((_, k) => (
            <button key={k} type="button" onClick={() => go(k)} aria-label={`Show testimonial ${k + 1}`} aria-current={k === i} className={cn("h-2 rounded-full transition-all", k === i ? "w-6 bg-primary" : "w-2 bg-border hover:bg-muted")} />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous testimonial" className="grid size-10 place-items-center rounded-full border border-border bg-card text-ink hover:shadow-e2"><ChevronLeft className="size-5" /></button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next testimonial" className="grid size-10 place-items-center rounded-full border border-border bg-card text-ink hover:shadow-e2"><ChevronRight className="size-5" /></button>
        </div>
      </div>
      {/* All quotes in the HTML for crawlers and no-JS */}
      <noscript>
        <ul>{items.map((x) => <li key={x.quote}>&ldquo;{x.quote}&rdquo; — {x.name}, {x.role}, {x.business}</li>)}</ul>
      </noscript>
    </div>
  );
}
