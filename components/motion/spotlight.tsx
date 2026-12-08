"use client";
import { useEffect, useRef } from "react";

/** Soft radial light that follows the cursor across its parent section. */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent || matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = parent.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    parent.addEventListener("pointermove", on);
    return () => parent.removeEventListener("pointermove", on);
  }, []);
  return <div ref={ref} aria-hidden className="spotlight" />;
}
