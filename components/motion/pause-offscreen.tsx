"use client";
import { useEffect, useRef } from "react";

/** Pauses every CSS animation inside its parent while the parent is off screen. */
export function PauseOffscreen() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) parent.removeAttribute("data-offscreen");
      else parent.setAttribute("data-offscreen", "");
    });
    io.observe(parent);
    return () => io.disconnect();
  }, []);
  return <span ref={ref} hidden />;
}
