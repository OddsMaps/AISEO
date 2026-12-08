"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getUtm, track } from "@/lib/analytics";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

const SIZES = ["1–5", "6–20", "21–50", "50+"];
const CLIENTS = ["1–10", "11–50", "51–200", "200+"];
const SERVICES = ["SEO", "Paid ads", "Social", "Web design", "Reputation", "Full-service"];
const VERTICALS = ["Automotive", "Medspa / aesthetics", "Dental", "Home services", "Other local"];

function Chips({ label, options, value, onChange, multi }: { label: string; options: string[]; value: string[]; onChange: (v: string[]) => void; multi?: boolean }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <button key={o} type="button" aria-pressed={on} onClick={() => onChange(multi ? (on ? value.filter((x) => x !== o) : [...value, o]) : [o])} className={cn("h-10 rounded-full border px-4 text-sm font-medium transition-colors", on ? "border-primary bg-primary-soft text-primary" : "border-border bg-card text-text hover:border-primary/50")}>
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Agency version of the funnel: agency size, clients, services, client industries + contact. */
export function AgencyForm() {
  const [size, setSize] = useState<string[]>([]);
  const [clients, setClients] = useState<string[]>([]);
  const [services, setServices] = useState<string[]>([]);
  const [verticals, setVerticals] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agency, setAgency] = useState("");
  const [hp, setHp] = useState("");
  const [err, setErr] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!size.length || !clients.length) return setErr("Please pick your agency size and number of clients.");
    if (name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(email)) return setErr("Please add your name and a valid work email.");
    setErr("");
    setState("sending");
    await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ status: "complete", formType: "agency", agency, agencySize: size[0], clientCount: clients[0], services, clientIndustries: verticals, name, email, sourceSection: "agencies", company_website_confirm: hp, ...getUtm(), timestamp: new Date().toISOString() }) }).catch(() => {});
    track("lead_submitted", { source: "agencies" });
    setState("done");
  }

  const field = "h-12 w-full rounded-[12px] border border-border bg-card px-4 text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-primary/70";
  return (
    <div className="rounded-[24px] border border-border bg-card p-6 shadow-e3 sm:p-8">
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center" role="status">
            <CheckCircle2 className="mx-auto size-12 text-green-text" />
            <p className="mt-4 font-display text-2xl font-semibold text-ink">Thanks! We&apos;ll be in touch within one business day.</p>
            <p className="mt-2 text-text">We&apos;ll send partner details to {email}.</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate className="space-y-6">
            <Chips label="Agency size (people)" options={SIZES} value={size} onChange={setSize} />
            <Chips label="Number of clients" options={CLIENTS} value={clients} onChange={setClients} />
            <Chips label="Services you offer" options={SERVICES} value={services} onChange={setServices} multi />
            <Chips label="Client industries" options={VERTICALS} value={verticals} onChange={setVerticals} multi />
            <div className="grid gap-4 sm:grid-cols-3">
              <div><label htmlFor="ag-name" className="mb-1.5 block text-sm font-medium text-ink">Your name</label><input id="ag-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} /></div>
              <div><label htmlFor="ag-email" className="mb-1.5 block text-sm font-medium text-ink">Work email</label><input id="ag-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} /></div>
              <div><label htmlFor="ag-agency" className="mb-1.5 block text-sm font-medium text-ink">Agency name</label><input id="ag-agency" autoComplete="organization" value={agency} onChange={(e) => setAgency(e.target.value)} className={field} /></div>
            </div>
            <div aria-hidden className="absolute -left-[9999px]"><label htmlFor="ag-hp">Leave empty</label><input id="ag-hp" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></div>
            <p aria-live="polite" className="min-h-5 text-sm text-red-text">{err}</p>
            <Button type="submit" variant="glow" size="lg" arrow loading={state === "sending"} loadingText="Sending…">Apply to become a partner</Button>
            <p className="text-xs text-muted">{siteConfig.trustLine}</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
