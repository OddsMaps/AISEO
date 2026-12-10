import { NextResponse } from "next/server";
import { z } from "zod";
import { isValidDomain, normalizeDomain } from "@/lib/scan/normalize";
import { safeAudit, unavailableResult } from "@/lib/scan/audit";

const Body = z.object({ domain: z.string().min(1).max(253) });

// Best-effort abuse guard per server instance. Google quotas are the hard cap.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 10;
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const domain = normalizeDomain(parsed.data.domain);
  if (!isValidDomain(domain)) return NextResponse.json({ error: "Invalid domain" }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const result = limited(ip) ? unavailableResult(domain) : await safeAudit(domain);
  return NextResponse.json(result, { headers: { "cache-control": "no-store" } });
}
