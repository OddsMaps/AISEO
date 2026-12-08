"use client";
import { useEffect, useState } from "react";
import { engines } from "@/lib/config";
import { cn } from "@/lib/utils";
import { EngineGlyph } from "./engine-glyph";

/** Idle: chips light up one by one in a loop. `done` = how many are green (during scan). */
export function EngineStrip({ done }: { done?: number }) {
  const [lit, setLit] = useState(-1);
  useEffect(() => {
    if (done !== undefined || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setLit((i) => (i + 1) % (engines.length + 2)), 700);
    return () => clearInterval(t);
  }, [done]);

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted">Checks visibility across</p>
      <ul className="flex flex-wrap justify-center gap-2">
        {engines.map((e, i) => {
          const green = done !== undefined && i < done;
          const on = done === undefined && i === lit;
          return (
            <li
              key={e}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] font-medium transition-all duration-300 ease-standard",
                green
                  ? "border-green/50 bg-green/10 text-green-text"
                  : on
                    ? "border-primary/50 bg-primary-soft text-ink shadow-e1 motion-safe:-translate-y-0.5"
                    : "border-border bg-card text-text",
              )}
            >
              <EngineGlyph engine={e} />
              {e}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
