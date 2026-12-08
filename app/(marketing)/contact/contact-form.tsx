"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd) as Record<string, string>;
    if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email ?? "") || !data.message) return setErr("Please fill in your name, a valid email and a message.");
    setErr("");
    setState("sending");
    await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ status: "complete", formType: "contact", sourceSection: "contact", ...data }) }).catch(() => {});
    setState("done");
  }
  if (state === "done") return <p role="status" className="flex items-center gap-2 rounded-[16px] bg-green/10 p-5 font-medium text-green-text"><CheckCircle2 className="size-5" /> Thanks! We&apos;ll reply within one business day.</p>;
  const field = "w-full rounded-[12px] border border-border bg-card px-4 text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-primary/70";
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-ink">Name</label><input id="c-name" name="name" autoComplete="name" className={`${field} h-12`} /></div>
        <div><label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-ink">Work email</label><input id="c-email" name="email" type="email" autoComplete="email" className={`${field} h-12`} /></div>
      </div>
      <div><label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium text-ink">How can we help?</label><textarea id="c-msg" name="message" rows={5} className={`${field} py-3`} /></div>
      <div aria-hidden className="absolute -left-[9999px]"><label htmlFor="c-hp">Leave empty</label><input id="c-hp" name="company_website_confirm" tabIndex={-1} autoComplete="off" /></div>
      <p aria-live="polite" className="min-h-5 text-sm text-red-text">{err}</p>
      <Button type="submit" size="lg" arrow loading={state === "sending"} loadingText="Sending…">Send message</Button>
    </form>
  );
}
