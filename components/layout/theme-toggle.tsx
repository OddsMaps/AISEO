"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

/** Sun/moon morph. Respects system setting; saves explicit choice. */
export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- read theme the boot script applied before paint
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }
  return (
    <button type="button" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-surface">
      <motion.svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" animate={{ rotate: dark ? 40 : 90 }} transition={{ type: "spring", stiffness: 200, damping: 18 }}>
        <mask id="moon-mask">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <motion.circle r="9" fill="black" animate={{ cx: dark ? 17 : 30, cy: dark ? 7 : 0 }} transition={{ type: "spring", stiffness: 200, damping: 18 }} />
        </mask>
        <motion.circle cx="12" cy="12" fill="currentColor" stroke="none" mask="url(#moon-mask)" animate={{ r: dark ? 9 : 5 }} transition={{ type: "spring", stiffness: 200, damping: 18 }} />
        <motion.g animate={{ opacity: dark ? 0 : 1, scale: dark ? 0.5 : 1 }} style={{ originX: "12px", originY: "12px" }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="1.5" x2="12" y2="3.5" transform={`rotate(${a} 12 12)`} />
          ))}
        </motion.g>
      </motion.svg>
    </button>
  );
}
