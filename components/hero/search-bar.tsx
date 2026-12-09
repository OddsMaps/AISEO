"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { isValidDomain, normalizeDomain } from "@/lib/scan/normalize";
import { cn } from "@/lib/utils";
import { FaviconPreview } from "./favicon-preview";

const EXAMPLES = ["yourdealership.com", "glowmedspa.com", "smiledental.com"];

/** Typewriter placeholder that cycles examples and pauses while focused. */
function useTypewriter(paused: boolean) {
  const [text, setText] = useState(EXAMPLES[0]);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let pos = EXAMPLES[0].length;
    let deleting = true;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (deleting) {
        pos--;
        if (pos <= 0) {
          deleting = false;
          i = (i + 1) % EXAMPLES.length;
        }
      } else {
        pos++;
      }
      const w = EXAMPLES[i];
      setText(w.slice(0, Math.max(0, pos)));
      let delay = deleting ? 40 : 85;
      if (!deleting && pos >= w.length) {
        deleting = true;
        delay = 1800;
      }
      t = setTimeout(tick, delay);
    };
    t = setTimeout(tick, 1800);
    return () => clearTimeout(t);
  }, [paused]);
  return text;
}

export function SearchBar({
  onScan,
  loading,
  defaultValue = "",
  size = "lg",
}: {
  onScan: (domain: string) => void;
  loading?: boolean;
  defaultValue?: string;
  size?: "lg" | "md";
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const [domain, setDomain] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const placeholder = useTypewriter(focused || value.length > 0);

  // Debounced normalize + validate → drives the live favicon. A paste (a big
  // jump in length) skips the debounce so the icon shows instantly.
  const lastLen = useRef(value.length);
  useEffect(() => {
    const jump = Math.abs(value.length - lastLen.current) > 3;
    lastLen.current = value.length;
    const t = setTimeout(() => {
      const d = normalizeDomain(value);
      const ok = isValidDomain(d);
      setDomain(ok ? d : null);
      if (ok) setError(false);
    }, jump ? 0 : 200);
    return () => clearTimeout(t);
  }, [value]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const d = normalizeDomain(value);
    if (!isValidDomain(d)) {
      setError(true);
      setShakeKey((k) => k + 1);
      inputRef.current?.focus();
      return;
    }
    setDomain(d);
    onScan(d);
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-[680px]" role="search" aria-label="Scan your website's AI visibility">
      <motion.div
        key={shakeKey}
        animate={shakeKey ? { x: [0, -4, 4, -4, 0] } : undefined}
        transition={{ duration: 0.32 }}
        className={cn(
          "search-halo flex flex-col gap-2 rounded-[28px] border border-transparent bg-card p-2 shadow-e2 transition-[box-shadow,transform,border-color] duration-200 ease-standard sm:flex-row sm:items-center sm:rounded-full",
          focused && "border-primary/60 shadow-e3 ring-2 ring-primary/70 motion-safe:sm:scale-[1.01]",
          error && "border-red ring-2 ring-red/60",
        )}
      >
        <div className={cn("flex flex-1 items-center gap-3 pl-4", size === "lg" ? "h-12" : "h-10")}>
          <FaviconPreview domain={domain} size={24} />
          <label htmlFor={id} className="sr-only">
            Your website
          </label>
          <input
            ref={inputRef}
            id={id}
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            aria-invalid={error || undefined}
            aria-describedby={`${id}-help`}
            className="h-full w-full min-w-0 bg-transparent text-[17px] text-ink outline-none placeholder:text-muted"
          />
        </div>
        <Magnetic>
          <Button type="submit" variant="glow" size={size === "lg" ? "lg" : "md"} arrow loading={loading} loadingText="Analyzing…" className="w-full sm:w-auto">
            Scan my visibility
          </Button>
        </Magnetic>
      </motion.div>

      <div id={`${id}-help`} aria-live="polite" className="mt-3 flex min-h-8 justify-center">
        <AnimatePresence mode="wait">
          {error ? (
            <motion.p key="err" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-sm text-red-text">
              Enter a website like yourbusiness.com
            </motion.p>
          ) : domain ? (
            <motion.span
              key={domain}
              initial={{ opacity: 0, scale: 0.8, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm text-ink shadow-e1"
            >
              <FaviconPreview domain={domain} size={16} />
              <span className="font-medium">{domain}</span>
              <CheckCircle2 aria-hidden className="size-4 text-green-text" />
              <span className="text-muted">Ready to scan</span>
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}
