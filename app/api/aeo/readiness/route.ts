import { NextResponse } from "next/server";
import { z } from "zod";
import { checkCrawlability } from "@/lib/aeo/crawl";
import { isValidDomain, normalizeDomain } from "@/lib/scan/normalize";

/**
 * Free "can AI read this site?" check (AEO step 9). Plain HTTP requests only,
 * so it costs $0 per scan. Cached per domain for a day, 10 checks/IP/hour.
 */
const Body = z.object({ domain: z.string().min(1).max(253) });
const PRIVATE_TLD = /\.(internal|local|localhost|lan|home|corp|intranet|test|invalid|example)$/;

const cache = new Map<string, { at: number; data: unknown }>();
const hits = new Map<string, { n: number; t: number }>();
const DAY = 86_400_000;
const HOUR = 3_600_000;

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > HOUR) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  return ++h.n > 10;
}

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const domain = normalizeDomain(parsed.data.domain);
  if (!isValidDomain(domain) || PRIVATE_TLD.test(domain)) return NextResponse.json({ error: "Invalid domain" }, { status: 400 });

  const hit = cache.get(domain);
  if (hit && Date.now() - hit.at < DAY) return NextResponse.json(hit.data, { headers: { "cache-control": "no-store" } });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many checks. Try again in an hour." }, { status: 429 });

  const checks = await checkCrawlability(domain);
  const failing = checks.filter((c) => !c.ok);
  const data = {
    domain,
    checkedAt: new Date().toISOString(),
    readable: !failing.some((c) => c.severity === "critical"),
    score: Math.round((100 * checks.filter((c) => c.ok).length) / checks.length),
    checks,
  };
  cache.set(domain, { at: Date.now(), data });
  return NextResponse.json(data, { headers: { "cache-control": "no-store" } });
}
