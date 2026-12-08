import { NextResponse } from "next/server";
import { z } from "zod";
import { isValidDomain, normalizeDomain } from "@/lib/scan/normalize";
import { mockScanner } from "@/lib/scan/mock";

const Body = z.object({ domain: z.string().min(1).max(253) });

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const domain = normalizeDomain(parsed.data.domain);
  if (!isValidDomain(domain)) return NextResponse.json({ error: "Invalid domain" }, { status: 400 });
  // TODO: replace mockScanner with the real scanning service.
  const result = await mockScanner.scanDomain(domain);
  return NextResponse.json(result, { headers: { "cache-control": "no-store" } });
}
