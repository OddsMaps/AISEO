import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/config";
import { allRoutes } from "@/lib/routes";
import { INDEXNOW_KEY } from "@/lib/indexnow";

/**
 * Ping IndexNow (Bing, Yandex and partners) after publishing. Bing's index
 * feeds ChatGPT search and Copilot. Call with POST {"urls": ["/blog/x"]} or
 * {"all": true}, authenticated with header x-indexnow-secret: INDEXNOW_SECRET (or the key).
 */
export async function POST(req: Request) {
  const key = INDEXNOW_KEY;
  // Separate secret so only you can trigger submissions; falls back to the key.
  if (req.headers.get("x-indexnow-secret") !== (process.env.INDEXNOW_SECRET ?? key)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { urls?: string[]; all?: boolean };
  const paths = body.all ? allRoutes().map((r) => r.path) : (body.urls ?? []);
  if (!paths.length) return NextResponse.json({ error: "No URLs" }, { status: 400 });
  const host = new URL(siteConfig.url).host;
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation: `${siteConfig.url}/${key}.txt`, urlList: paths.map((p) => `${siteConfig.url}${p}`) }),
  });
  return NextResponse.json({ ok: res.ok, status: res.status, submitted: paths.length });
}
