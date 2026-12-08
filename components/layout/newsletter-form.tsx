"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(email)) return;
        // TODO: wire to your email platform
        setDone(true);
      }}
      className="relative flex h-12 max-w-sm items-center rounded-full border border-border bg-card p-1 pl-4 focus-within:ring-2 focus-within:ring-primary/70"
    >
      <label htmlFor="nl-email" className="sr-only">
        Email address
      </label>
      <input id="nl-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@business.com" disabled={done} className="h-full flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted" />
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.span key="ok" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-green px-4 text-sm font-medium text-white" role="status">
            <Check className="size-4" /> Subscribed
          </motion.span>
        ) : (
          <motion.button key="btn" type="submit" exit={{ opacity: 0 }} className="h-10 rounded-full bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">
            Subscribe
          </motion.button>
        )}
      </AnimatePresence>
    </form>
  );
}
