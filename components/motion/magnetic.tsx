"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

/** Drifts children up to 6px toward the cursor within ~60px. Desktop only. */
export function Magnetic({ children, strength = 6 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 400, damping: 30 });
  const y = useSpring(useMotionValue(0), { stiffness: 400, damping: 30 });

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set((dx / (r.width / 2 + 60)) * strength);
    y.set((dy / (r.height / 2 + 60)) * strength);
  }
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="inline-block p-[60px] -m-[60px]"
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
