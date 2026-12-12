"use client";

export type AnalyticsEvent =
  | "scan_started"
  | "scan_completed"
  | "funnel_opened"
  | "funnel_step_completed"
  | "lead_partial"
  | "lead_submitted"
  | "lead_qualified"
  | "call_booked"
  | "ai_referral";

type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    posthog?: { capture: (e: string, p?: Props) => void };
    fbq?: (...args: unknown[]) => void;
  }
}

/** One call fans out to GA4, PostHog and Meta Pixel when they're loaded. */
export function track(event: AnalyticsEvent, props: Props = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, props);
    window.posthog?.capture(event, props);
    if (event === "lead_submitted") window.fbq?.("track", "Lead", props);
    if (event === "call_booked") window.fbq?.("track", "Schedule", props);
    if (process.env.NODE_ENV === "development") console.debug("[track]", event, props);
  } catch {
    /* analytics must never break the page */
  }
}

export function getUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"]) {
    const v = p.get(k);
    if (v) out[k] = v;
  }
  return out;
}
