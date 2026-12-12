"use client";
import { useEffect, useRef } from "react";

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], summary, label, select';
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]';

/**
 * A soft ring that trails the pointer and reacts to what is underneath it:
 * grows over links and buttons, shows a label over media marked
 * data-cursor="Label", and steps aside over text fields. The native cursor
 * stays visible. Fine pointers only; nothing renders for touch or reduced motion.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ring.current;
    const text = label.current;
    if (!el || !text) return;
    const mq = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;

    let x = -100, y = -100, tx = -100, ty = -100, raf = 0, shown = false;
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.translate = `${x}px ${y}px`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const setState = (target: Element | null) => {
      const media = target?.closest<HTMLElement>("[data-cursor]");
      if (media) {
        el.dataset.state = "label";
        text.textContent = media.dataset.cursor ?? "";
      } else if (target?.closest(TEXT)) {
        el.dataset.state = "text";
      } else if (target?.closest(INTERACTIVE)) {
        el.dataset.state = "link";
      } else {
        delete el.dataset.state;
      }
      el.toggleAttribute("data-dark", !!target?.closest(".forest, .forest-nav, .dark"));
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        x = tx;
        y = ty;
        el.dataset.visible = "";
      }
      setState(e.target as Element);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const down = () => el.setAttribute("data-down", "");
    const up = () => el.removeAttribute("data-down");
    const leave = () => {
      shown = false;
      delete el.dataset.visible;
    };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    addEventListener("pointerup", up, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ring} aria-hidden className="cursor-ring">
      <span ref={label} className="cursor-label" />
    </div>
  );
}
