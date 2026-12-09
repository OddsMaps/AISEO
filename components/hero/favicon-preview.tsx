"use client";
import { useEffect, useState } from "react";
import { preconnect } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Globe } from "lucide-react";
import { monogram, resolveFavicon } from "@/lib/scan/favicon";
import { cn } from "@/lib/utils";

type State = { kind: "idle" } | { kind: "loading" } | { kind: "img"; src: string } | { kind: "mono" };

/** Live favicon: globe → skeleton → favicon (Google, then DDG) → monogram. */
export function FaviconPreview({ domain, size = 28, className }: { domain: string | null; size?: number; className?: string }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  // Open the connection to Google's icon CDN before anyone types.
  preconnect("https://www.google.com");
  preconnect("https://t0.gstatic.com");

  useEffect(() => {
    let alive = true;
    if (!domain) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- resetting in response to an external prop change
      setState({ kind: "idle" });
      return;
    }
     
    setState({ kind: "loading" });
    resolveFavicon(domain).then((src) => {
      if (alive) setState(src ? { kind: "img", src } : { kind: "mono" });
    });
    return () => {
      alive = false;
    };
  }, [domain]);

  const key = state.kind === "img" || state.kind === "mono" ? `${state.kind}-${domain}` : state.kind;

  return (
    <span className={cn("relative inline-grid shrink-0 place-items-center", className)} style={{ width: size, height: size }} aria-hidden>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={key}
          className="absolute inset-0 grid place-items-center"
          initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
        >
          {state.kind === "idle" && <Globe className="size-[70%] text-muted" strokeWidth={1.75} />}
          {state.kind === "loading" && <span className="skeleton size-full rounded-full" />}
          {state.kind === "img" && (
            // eslint-disable-next-line @next/next/no-img-element -- remote favicon, tiny, no optimization needed
            <img src={state.src} alt="" width={size} height={size} referrerPolicy="no-referrer" className="size-full rounded-md object-contain" />
          )}
          {state.kind === "mono" && domain && (
            <span
              className="grid size-full place-items-center rounded-full font-display text-white"
              style={{ background: monogram(domain).color, fontSize: size * 0.5, fontWeight: 600 }}
            >
              {monogram(domain).letter}
            </span>
          )}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
