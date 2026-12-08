import { NextResponse } from "next/server";
import { z } from "zod";

/**
 * Receives partial and full leads from the funnel and forwards them to
 * CRM_WEBHOOK_URL (GoHighLevel, HubSpot, Zapier...). Returns quickly.
 */
const Lead = z
  .object({
    status: z.enum(["partial", "complete"]),
    email: z.string().email(),
    company_website_confirm: z.string().optional(), // honeypot: must stay empty
  })
  .passthrough();

// Basic in-memory rate limit (per instance). Use Upstash/KV for multi-region.
const hits = new Map<string, { n: number; t: number }>();
const WINDOW = 60_000;
const MAX = 10;

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > WINDOW) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n++;
  return h.n > MAX;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const parsed = Lead.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid lead" }, { status: 400 });
  // Honeypot filled: pretend success, drop silently.
  if (parsed.data.company_website_confirm) return NextResponse.json({ ok: true });

  const { company_website_confirm: _hp, ...lead } = parsed.data;
  void _hp;
  const payload = { ...lead, receivedAt: new Date().toISOString(), userAgent: req.headers.get("user-agent") };

  const url = process.env.CRM_WEBHOOK_URL;
  if (url) {
    // Fire with a short timeout so the visitor never waits on the CRM.
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    }).catch((e) => console.error("[lead] webhook failed", e));
    clearTimeout(timer);
  } else if (process.env.NODE_ENV !== "production") {
    console.info("[lead] CRM_WEBHOOK_URL not set; lead:", payload);
  }
  return NextResponse.json({ ok: true });
}
