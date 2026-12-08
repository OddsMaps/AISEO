"use client";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getUtm, track } from "@/lib/analytics";
import { useFunnel } from "./funnel-context";

const KEY = "aiseo-exit-shown";

/** Once per session, not in the first 10s, never while the funnel is open. Desktop: mouse leaves top. Mobile: fast upward scroll. */
export function ExitIntent() {
  const { isOpen: funnelOpen } = useFunnel();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const funnelRef = useRef(funnelOpen);
  useEffect(() => {
    funnelRef.current = funnelOpen;
  }, [funnelOpen]);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return;
    const start = Date.now();
    const trigger = () => {
      if (Date.now() - start < 10_000 || funnelRef.current || sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, "1");
      setOpen(true);
    };
    const onLeave = (e: MouseEvent) => e.clientY <= 0 && !e.relatedTarget && trigger();
    let lastY = scrollY;
    let lastT = performance.now();
    const onScroll = () => {
      const now = performance.now();
      const v = (lastY - scrollY) / (now - lastT); // px/ms upward
      if (matchMedia("(pointer: coarse)").matches && v > 2.5 && scrollY > 600) trigger();
      lastY = scrollY;
      lastT = now;
    };
    document.addEventListener("mouseout", onLeave);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mouseout", onLeave);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ status: "partial", email, sourceSection: "exit-intent", ...getUtm() }) }).catch(() => {});
    track("lead_partial", { source: "exit-intent" });
    setDone(true);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby="exit-desc">
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ type: "spring", stiffness: 400, damping: 30 }} className="fixed left-1/2 top-1/2 z-[71] w-[min(480px,92vw)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[24px] bg-card p-8 shadow-e3 outline-none">
                <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-[image:var(--gradient)]" />
                <Dialog.Close className="absolute right-4 top-4 rounded-full p-2 text-muted hover:bg-surface hover:text-ink" aria-label="Close"><X className="size-5" /></Dialog.Close>
                <Dialog.Title className="font-display text-2xl font-semibold text-ink">Before you go — get your free AI visibility snapshot</Dialog.Title>
                <p id="exit-desc" className="mt-2 text-text">We&apos;ll email you a quick look at how AI engines describe your business. No call required.</p>
                {done ? (
                  <p className="mt-6 flex items-center gap-2 rounded-[12px] bg-green/10 p-4 font-medium text-green-text" role="status"><Check className="size-5" /> On its way. Check your inbox.</p>
                ) : (
                  <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="exit-email" className="sr-only">Work email</label>
                    <input id="exit-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourbusiness.com" className="h-12 flex-1 rounded-[12px] border border-border bg-card px-4 text-ink outline-none focus:ring-2 focus:ring-primary/70" />
                    <Button type="submit" size="lg">Send it</Button>
                  </form>
                )}
                <p className="mt-3 text-xs text-muted">No obligation · Your data stays private</p>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
