"use client";
import { useMemo, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CalendarPlus, UserRound } from "lucide-react";
import { ScoreGauge } from "@/components/hero/score-gauge";
import { siteConfig } from "@/lib/config";

interface Booking { name?: string; email?: string; startTime?: string; score?: number; domain?: string }

const COLORS = ["#f55200", "#4d4848", "#cccac7", "#f55200", "#f55200"];

function Confetti() {
  // Deterministic pseudo-random spread (pure render)
  const rnd = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const pieces = Array.from({ length: 36 }, (_, i) => ({ i, x: (rnd(i, 1) - 0.5) * 520, y: -120 - rnd(i, 2) * 200, r: rnd(i, 3) * 540, c: COLORS[i % COLORS.length], d: 0.9 + rnd(i, 4) * 0.6 }));
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-10">
      {pieces.map((p) => (
        <motion.span
          key={p.i}
          className="absolute block h-2.5 w-1.5 rounded-sm"
          style={{ background: p.c }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 420], opacity: [1, 1, 0], rotate: p.r }}
          transition={{ duration: p.d * 1.8, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

function calLinks(start: Date, title: string) {
  const end = new Date(start.getTime() + 30 * 60_000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const details = "Your free AI visibility review and strategy call.";
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent(details)}`;
  const outlook = `https://outlook.live.com/calendar/0/deeplink/compose?subject=${encodeURIComponent(title)}&startdt=${start.toISOString()}&enddt=${end.toISOString()}&body=${encodeURIComponent(details)}`;
  const ics = `data:text/calendar;charset=utf-8,${encodeURIComponent(
    ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`, `SUMMARY:${title}`, `DESCRIPTION:${details}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n"),
  )}`;
  return { google, outlook, ics };
}

export function BookedHeader() {
  const reduce = useReducedMotion();
  const raw = useSyncExternalStore(
    () => () => {},
    () => sessionStorage.getItem("aiseo-booking") ?? "{}",
    () => "{}",
  );
  const b = useMemo<Booking>(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }, [raw]);
  const first = b.name?.split(" ")[0];
  const start = b.startTime ? new Date(b.startTime) : null;
  const links = start ? calLinks(start, `${siteConfig.name} strategy call`) : null;

  return (
    <section className="relative text-center">
      {!reduce && <Confetti />}
      <svg viewBox="0 0 52 52" className="mx-auto mb-6 size-16" aria-hidden>
        <circle cx="26" cy="26" r="24" fill="none" stroke="var(--accent-green)" strokeWidth="3" opacity=".25" />
        <motion.path d="M15 27 l7 7 l15 -16" fill="none" stroke="var(--accent-green)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.2 }} />
      </svg>
      <h1 className="h2">You&apos;re booked{first ? `, ${first}` : ""}!</h1>
      <p className="mx-auto mt-3 max-w-xl text-text">
        {start
          ? `Your strategy call is on ${start.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at ${start.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}.`
          : "Your strategy call is confirmed. Check your inbox for the details."}
        {b.email && ` We sent a confirmation to ${b.email}.`}
      </p>
      {links && (
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {[
            { href: links.google, label: "Google Calendar" },
            { href: links.outlook, label: "Outlook" },
          ].map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-ink shadow-e1 hover:shadow-e2">
              <CalendarPlus className="size-4 text-primary" /> {l.label}
            </a>
          ))}
          <a href={links.ics} download="strategy-call.ics" className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-ink shadow-e1 hover:shadow-e2">
            <CalendarPlus className="size-4 text-primary" /> .ics file
          </a>
        </div>
      )}
      <div className="mx-auto mt-10 grid max-w-2xl items-center gap-6 rounded-[24px] border border-border bg-card p-6 text-left shadow-e2 sm:grid-cols-[auto_1fr]">
        <div className="flex items-center gap-3 sm:flex-col sm:text-center">
          {/* TODO: real rep photo + name */}
          <span className="grid size-16 place-items-center rounded-full bg-primary-soft text-primary">
            <UserRound className="size-8" strokeWidth={1.5} />
          </span>
          <span>
            <span className="block text-sm font-semibold text-ink">Your strategist</span>
            <span className="block text-xs text-muted">AI visibility specialist</span>
          </span>
        </div>
        {typeof b.score === "number" ? (
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6">
            <ScoreGauge score={b.score} size={150} />
            <p className="text-sm text-text">
              {b.domain ? <strong className="text-ink">{b.domain}</strong> : "Your site"} scored {b.score}/100 in the preview. We&apos;ll walk you through all 25 prompts on the call.
            </p>
          </div>
        ) : (
          <p className="text-sm text-text">We&apos;ll walk you through how every major AI engine sees your business, prompt by prompt.</p>
        )}
      </div>
    </section>
  );
}
