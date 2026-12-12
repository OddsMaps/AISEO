"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft, Building2, Car, CheckCircle2, Clock, Crown, Globe, Heart, Lock, MapPin, Megaphone,
  MessageSquareText, ShieldCheck, Smile, Sparkles, Store, Swords, Target, TrendingUp, User, Users, Wallet, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaviconPreview } from "@/components/hero/favicon-preview";
import { ScoreGauge } from "@/components/hero/score-gauge";
import { siteConfig } from "@/lib/config";
import { getUtm, track } from "@/lib/analytics";
import { AI_SOURCE_KEY } from "@/lib/ai-referral";
import { isQualified, scoreLead } from "@/lib/lead-scoring";
import { isValidDomain, normalizeDomain } from "@/lib/scan/normalize";
import {
  budgetOptions, businessTypes, contactSchema, goalOptions, isFreeEmail, heardOptions, locationOptions, roleOptions, timelineOptions,
  type PartialAnswers,
} from "@/lib/funnel-schema";
import { cn } from "@/lib/utils";
import type { FunnelContext } from "./funnel-context";
import { BookingEmbed } from "./booking-embed";

const STORAGE_KEY = "aiseo-funnel-v1";

type ChoiceKey = "businessType" | "locations" | "budget" | "goal" | "role" | "timeline" | "heardFrom";
type Choice = { value: string; icon: typeof Car };

interface ChoiceStep {
  kind: "choice";
  key: ChoiceKey;
  title: string;
  hint?: string;
  options: Choice[];
}
type Step = { kind: "website" } | ChoiceStep | { kind: "contact" };

const ICONS = {
  businessType: [Car, Building2, Sparkles, Heart, Smile, Crown, Store],
  locations: [MapPin, MapPin, Building2, Building2],
  budget: [Wallet, Wallet, Wallet, Wallet],
  goal: [TrendingUp, Swords, MessageSquareText, ShieldCheck],
  role: [Crown, Users, Megaphone, Building2],
  timeline: [Zap, Clock, Clock, Target],
  heardFrom: [Sparkles, Globe, Megaphone, Users, Store],
};
const opts = (key: ChoiceKey, values: readonly string[]): Choice[] => values.map((value, i) => ({ value, icon: ICONS[key][i] ?? Store }));

const STEPS: Step[] = [
  { kind: "website" },
  { kind: "choice", key: "businessType", title: "What type of business?", options: opts("businessType", businessTypes) },
  { kind: "choice", key: "locations", title: "How many locations?", options: opts("locations", locationOptions) },
  {
    kind: "choice",
    key: "budget",
    title: "Current monthly marketing budget?",
    hint: "Helps us recommend the right plan, not a price.",
    options: opts("budget", budgetOptions),
  },
  { kind: "choice", key: "goal", title: "What's your #1 goal?", options: opts("goal", goalOptions) },
  { kind: "choice", key: "role", title: "What's your role?", options: opts("role", roleOptions) },
  { kind: "choice", key: "timeline", title: "When do you want to start?", options: opts("timeline", timelineOptions) },
  { kind: "choice", key: "heardFrom", title: "How did you hear about us?", options: opts("heardFrom", heardOptions) },
  { kind: "contact" },
];

const REASSURANCE = [
  "We'll check this site across 6 AI engines.",
  "We specialize by industry, so your review is relevant.",
  "Multi-location? We track every location separately.",
  "This only helps us size the right plan. It's never a price.",
  "Your review will focus on what matters most to you.",
  "So we send the right level of detail.",
  "No pressure. Plenty of clients start by researching.",
  "Helps us see which channels actually send people our way.",
  "Your data stays private. We never sell it.",
];

type Outcome = { kind: "qualified" } | { kind: "nurture" };

export function Funnel({ context, onClose, fullPage }: { context: FunnelContext; onClose?: () => void; fullPage?: boolean }) {
  const reduce = useReducedMotion();
  const [answers, setAnswers] = useState<PartialAnswers>({});
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const partialSent = useRef(false);
  const hydrated = useRef(false);

  // Restore from localStorage, then apply context (domain from scan wins).
  useEffect(() => {
    let saved: { answers?: PartialAnswers; step?: number } = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    } catch {}
    const restored = { ...saved.answers };
    if (context.domain) restored.website = context.domain;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring saved answers from localStorage
    setAnswers(restored);
    if (saved.step && saved.step < STEPS.length && (!context.domain || saved.answers?.website === context.domain)) setStep(saved.step);
    hydrated.current = true;
  }, [context.domain]);

  useEffect(() => {
    if (!hydrated.current || outcome) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, step }));
  }, [answers, step, outcome]);

  const total = STEPS.length;
  const current = STEPS[step];
  const domain = useMemo(() => {
    const d = normalizeDomain(answers.website ?? "");
    return isValidDomain(d) ? d : null;
  }, [answers.website]);

  const go = useCallback(
    (to: number) => {
      setDir(to > step ? 1 : -1);
      if (to > step) track("funnel_step_completed", { step: step + 1, source: context.sourceSection });
      setStep(to);
    },
    [step, context.sourceSection],
  );

  const meta = useCallback(
    () => ({
      sourceSection: context.sourceSection,
      scanDomain: context.scanResult?.domain ?? domain ?? undefined,
      scanScore: context.scanResult?.score,
      ...getUtm(),
      referrer: document.referrer || undefined,
      aiSource: sessionStorage.getItem(AI_SOURCE_KEY) || undefined,
      landingPage: sessionStorage.getItem("aiseo-landing") ?? location.pathname,
      device: matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop",
      timestamp: new Date().toISOString(),
    }),
    [context, domain],
  );

  const sendPartial = useCallback(
    (email: string) => {
      if (partialSent.current) return;
      partialSent.current = true;
      track("lead_partial", { source: context.sourceSection });
      fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status: "partial", ...answers, email, ...meta() }),
        keepalive: true,
      }).catch(() => {});
    },
    [answers, meta, context.sourceSection],
  );

  async function submit(contact: { name: string; email: string; phone: string; consent: boolean; hp: string }) {
    setSubmitting(true);
    const all = { ...answers, name: contact.name, email: contact.email, phone: contact.phone, consent: contact.consent };
    const score = scoreLead(all);
    const qualified = isQualified(all);
    await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status: "complete", ...all, leadScore: score, qualified, company_website_confirm: contact.hp, ...meta() }),
    }).catch(() => {});
    track("lead_submitted", { score, qualified, source: context.sourceSection });
    if (qualified) track("lead_qualified", { score });
    sessionStorage.setItem("aiseo-booking", JSON.stringify({ name: contact.name, email: contact.email, phone: contact.phone, domain, score: context.scanResult?.score }));
    localStorage.removeItem(STORAGE_KEY);
    setAnswers(all);
    setSubmitting(false);
    setDir(1);
    setOutcome(qualified ? { kind: "qualified" } : { kind: "nurture" });
  }

  const variants = {
    enter: (d: number) => ({ x: reduce ? 0 : d * 48, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: reduce ? 0 : d * -48, opacity: 0 }),
  };

  const progress = outcome ? 1 : step / total;

  return (
    <div className={cn("grid h-full min-h-0 md:grid-cols-[1fr_260px]", fullPage && "md:min-h-[640px]")}>
      <div className="flex min-h-0 flex-col">
        {/* Progress */}
        <div className="px-6 pr-14 pt-6 sm:px-8 sm:pr-16">
          <div className="mb-3 flex items-center justify-between text-sm text-muted">
            {!outcome && step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} className="inline-flex items-center gap-1 rounded-full px-2 py-1 -ml-2 hover:bg-surface hover:text-ink">
                <ArrowLeft className="size-4" /> Back
              </button>
            ) : (
              <span />
            )}
            <span className="tabular" aria-live="polite">
              {outcome ? "Done" : `Step ${step + 1} of ${total}`}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-surface" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="Application progress">
            <motion.div className="h-full rounded-full bg-primary" animate={{ width: `${Math.max(4, progress * 100)}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
          </div>
        </div>

        {/* Step body */}
        <div className="relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-6 py-8 sm:px-8">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={outcome ? outcome.kind : step}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
            >
              {outcome?.kind === "qualified" ? (
                <Qualified name={answers.name ?? ""} email={answers.email ?? ""} phone={answers.phone ?? ""} />
              ) : outcome?.kind === "nurture" ? (
                <Nurture email={answers.email ?? ""} onClose={onClose} />
              ) : current.kind === "website" ? (
                <WebsiteStep value={answers.website ?? ""} onChange={(website) => setAnswers((a) => ({ ...a, website }))} onNext={() => go(1)} />
              ) : current.kind === "choice" ? (
                <ChoiceStepView
                  step={current}
                  value={answers[current.key] as string | undefined}
                  onPick={(v) => {
                    setAnswers((a) => ({ ...a, [current.key]: v }));
                    setTimeout(() => go(step + 1), 250);
                  }}
                />
              ) : (
                <ContactStep initial={answers} onValidEmail={sendPartial} onSubmit={submit} submitting={submitting} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Personal side panel (desktop) */}
      <aside className="hidden flex-col gap-5 border-l border-border bg-surface p-6 pt-16 md:flex">
        <div className="flex items-center gap-3">
          <FaviconPreview domain={domain} size={32} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink">{domain ?? "Your website"}</p>
            <p className="text-xs text-muted">Free AI visibility review</p>
          </div>
        </div>
        {context.scanResult && (
          <div className="flex flex-col items-center rounded-[20px] border border-border bg-card p-4">
            <ScoreGauge score={context.scanResult.score} size={150} label={context.scanResult.label} />
          </div>
        )}
        <AnimatePresence mode="wait">
          <motion.p
            key={outcome ? "o" : step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm leading-relaxed text-text"
          >
            {outcome ? "You're all set. Talk soon!" : REASSURANCE[step]}
          </motion.p>
        </AnimatePresence>
        <ul className="mt-auto space-y-2 text-xs text-muted">
          {siteConfig.trustLine.split(" · ").map((t) => (
            <li key={t} className="flex items-center gap-2">
              <CheckCircle2 className="size-3.5 text-green-text" /> {t}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function StepTitle({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <div className="mb-6">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">{children}</h2>
      {hint && <p className="mt-2 text-sm text-muted">{hint}</p>}
    </div>
  );
}

function WebsiteStep({ value, onChange, onNext }: { value: string; onChange: (v: string) => void; onNext: () => void }) {
  const [error, setError] = useState(false);
  const d = normalizeDomain(value);
  const ok = isValidDomain(d);
  function next(e: React.FormEvent) {
    e.preventDefault();
    if (!ok) return setError(true);
    onChange(d);
    onNext();
  }
  return (
    <form onSubmit={next} noValidate>
      <StepTitle hint="We'll run your free review on this site.">What&apos;s your website?</StepTitle>
      <label htmlFor="f-website" className="sr-only">
        Website
      </label>
      <div className={cn("flex h-14 items-center gap-3 rounded-[12px] border bg-card px-4 transition-shadow focus-within:ring-2 focus-within:ring-primary/70", error ? "border-red" : "border-border")}>
        {ok ? <FaviconPreview domain={d} size={22} /> : <Globe className="size-5 text-muted" strokeWidth={1.75} />}
        <input
          id="f-website"
          autoFocus
          inputMode="url"
          autoCapitalize="none"
          spellCheck={false}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setError(false);
          }}
          placeholder="yourbusiness.com"
          aria-invalid={error || undefined}
          aria-describedby="f-website-err"
          className="h-full w-full bg-transparent text-lg text-ink outline-none placeholder:text-muted"
        />
      </div>
      <p id="f-website-err" aria-live="polite" className="mt-2 min-h-5 text-sm text-red-text">
        {error && "Enter a website like yourbusiness.com"}
      </p>
      <Button type="submit" size="lg" arrow className="mt-4">
        Continue
      </Button>
      <p className="mt-3 text-xs text-muted">Press Enter ↵</p>
    </form>
  );
}

function ChoiceStepView({ step, value, onPick }: { step: ChoiceStep; value?: string; onPick: (v: string) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div>
      <StepTitle hint={step.hint}>{step.title}</StepTitle>
      <div role="radiogroup" aria-label={step.title} className="grid gap-3 sm:grid-cols-2">
        {step.options.map((o, i) => {
          const selected = value === o.value;
          const Icon = o.icon;
          return (
            <motion.button
              key={o.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              autoFocus={i === 0 && !value}
              onClick={() => onPick(o.value)}
              onKeyDown={(e) => {
                const n = step.options.length;
                if (e.key === "ArrowDown" || e.key === "ArrowRight") refs.current[(i + 1) % n]?.focus();
                if (e.key === "ArrowUp" || e.key === "ArrowLeft") refs.current[(i - 1 + n) % n]?.focus();
              }}
              animate={selected ? { scale: [1, 1.03, 1] } : { scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className={cn(
                "relative flex min-h-16 items-center gap-3 rounded-[16px] border bg-card px-4 py-3 text-left text-[15px] font-medium text-ink shadow-e1 transition-[border-color,box-shadow,background-color] duration-200 hover:border-primary/50 hover:shadow-e2",
                selected ? "border-primary bg-primary-soft ring-1 ring-primary" : "border-border",
              )}
            >
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-[10px]", selected ? "bg-primary text-on-primary" : "bg-primary-soft text-primary")}>
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              {o.value}
              {selected && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute right-3 top-3 grid size-5 place-items-center rounded-full bg-primary text-on-primary">
                  <CheckCircle2 className="size-5" />
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function formatPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

function ContactStep({
  initial,
  onValidEmail,
  onSubmit,
  submitting,
}: {
  initial: PartialAnswers;
  onValidEmail: (email: string) => void;
  onSubmit: (c: { name: string; email: string; phone: string; consent: boolean; hp: string }) => void;
  submitting: boolean;
}) {
  const [name, setName] = useState(initial.name ?? "");
  const [email, setEmail] = useState(initial.email ?? "");
  const [phone, setPhone] = useState(initial.phone ?? "");
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const emailOk = contactSchema.shape.email.safeParse(email).success;

  function handle(e: React.FormEvent) {
    e.preventDefault();
    const r = contactSchema.safeParse({ name, email, phone, consent });
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const issue of r.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setErrors(errs);
      return;
    }
    onSubmit({ name: name.trim(), email: email.trim(), phone, consent, hp });
  }

  const field = "h-12 w-full rounded-[12px] border bg-card px-4 text-ink outline-none transition-shadow placeholder:text-muted focus:ring-2 focus:ring-primary/70";

  return (
    <form onSubmit={handle} noValidate onKeyDown={(e) => e.key === "Enter" && (e.metaKey || e.ctrlKey) && handle(e)}>
      <StepTitle hint="We'll send your full AI visibility report here.">Where should we send your report?</StepTitle>
      <div className="space-y-4">
        <div>
          <label htmlFor="f-name" className="mb-1.5 block text-sm font-medium text-ink">
            Full name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input id="f-name" autoFocus autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name || undefined} aria-describedby="f-name-err" className={cn(field, "pl-10", errors.name ? "border-red" : "border-border")} placeholder="Jordan Smith" />
          </div>
          <FieldError id="f-name-err" message={errors.name} />
        </div>
        <div>
          <label htmlFor="f-email" className="mb-1.5 block text-sm font-medium text-ink">
            Work email
          </label>
          <input
            id="f-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => emailOk && onValidEmail(email.trim())}
            aria-invalid={!!errors.email || undefined}
            aria-describedby="f-email-err f-email-hint"
            className={cn(field, errors.email ? "border-red" : "border-border")}
            placeholder="you@yourbusiness.com"
          />
          <FieldError id="f-email-err" message={errors.email} />
          {emailOk && isFreeEmail(email) && !errors.email && (
            <p id="f-email-hint" className="mt-1.5 text-sm text-muted">
              A business email gets you reviewed faster.
            </p>
          )}
        </div>
        <div>
          <label htmlFor="f-phone" className="mb-1.5 block text-sm font-medium text-ink">
            Mobile
          </label>
          <input id="f-phone" type="tel" autoComplete="tel-national" inputMode="tel" value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} aria-invalid={!!errors.phone || undefined} aria-describedby="f-phone-err" className={cn(field, errors.phone ? "border-red" : "border-border")} placeholder="(555) 123-4567" />
          <FieldError id="f-phone-err" message={errors.phone} />
        </div>
        {/* Honeypot: hidden from people and assistive tech */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="f-company-confirm">Leave this empty</label>
          <input id="f-company-confirm" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
        </div>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-text">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-describedby="f-consent-err" className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]" />
            <span>
              I agree that {siteConfig.name} may call or text me about my review at the number above, including by automated means. Consent isn&apos;t a condition of purchase. Msg &amp; data rates may apply. Reply STOP to opt out.{" "}
              <a href="/sms-terms" className="text-primary underline-offset-2 hover:underline">
                SMS Terms
              </a>
            </span>
          </label>
          <FieldError id="f-consent-err" message={errors.consent} />
        </div>
      </div>
      <Button type="submit" variant="glow" size="lg" arrow loading={submitting} loadingText="Sending…" className="mt-6 w-full sm:w-auto">
        {siteConfig.cta.long}
      </Button>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
        <Lock className="size-3" /> {siteConfig.trustLine}
      </p>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p id={id} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: [4, -3, 0] }} exit={{ opacity: 0 }} className="mt-1.5 text-sm text-red-text" role="alert">
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Qualified({ name, email, phone }: { name: string; email: string; phone: string }) {
  return (
    <div>
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="mb-4 inline-grid size-12 place-items-center rounded-full bg-green/15 text-green-text">
        <CheckCircle2 className="size-7" />
      </motion.div>
      <StepTitle hint="Pick a time that works. Your review will be ready for the call.">You qualify for a free strategy call 🎉</StepTitle>
      <BookingEmbed name={name} email={email} phone={phone} />
    </div>
  );
}

function Nurture({ email, onClose }: { email: string; onClose?: () => void }) {
  return (
    <div className="max-w-lg">
      <div className="mb-4 inline-grid size-12 place-items-center rounded-full bg-primary-soft text-primary">
        <Sparkles className="size-6" />
      </div>
      <StepTitle>Thanks! Your full AI visibility report is on its way.</StepTitle>
      <p className="text-text">
        We&apos;ll send it to <strong className="text-ink">{email}</strong>. In the meantime, our free guides explain how AI decides who to recommend.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link href="/blog" className="inline-flex h-11 items-center rounded-full bg-primary px-5 font-medium text-on-primary hover:bg-primary-hover">
          Browse free resources
        </Link>
        {siteConfig.bookingUrl ? (
          <a href={siteConfig.bookingUrl} target="_blank" rel="noopener" className="link-underline text-sm text-muted hover:text-ink">
            Want to talk anyway? Book here
          </a>
        ) : (
          <button type="button" onClick={onClose} className="link-underline text-sm text-muted hover:text-ink">
            Close
          </button>
        )}
      </div>
    </div>
  );
}
