import { isValidDomain, normalizeDomain } from "@/lib/scan/normalize";

/**
 * GET /api/favicon?d=<anything a person typed>
 *
 * Returns the best favicon we can find for the site, served from our own
 * origin (so CSP, ad blockers and referrer rules never get in the way), or
 * 404 when nothing real exists so the client shows its lettermark.
 *
 * Sources, in order: Google s2, DuckDuckGo, the site's own <link rel=icon>
 * tags, /favicon.ico, /apple-touch-icon.png, icon.horse. Each host variant
 * (bare and www.) is tried. Results are cached at the edge for a week.
 */

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const MAX_BYTES = 600_000;
const memo = new Map<string, { body: ArrayBuffer; type: string; at: number } | null>();
const MEMO_TTL = 1000 * 60 * 60 * 6;

type Hit = { body: ArrayBuffer; type: string };

async function grab(url: string, ms = 3500): Promise<Hit | null> {
  try {
    const res = await fetch(url, {
      headers: { "user-agent": UA, accept: "image/avif,image/webp,image/png,image/svg+xml,image/*,*/*;q=0.8" },
      redirect: "follow",
      signal: AbortSignal.timeout(ms),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const len = Number(res.headers.get("content-length") ?? 0);
    if (len > MAX_BYTES) return null;
    const body = await res.arrayBuffer();
    if (body.byteLength < 70 || body.byteLength > MAX_BYTES) return null;
    const type = sniff(new Uint8Array(body), res.headers.get("content-type") ?? "");
    if (!type) return null;
    return { body, type };
  } catch {
    return null;
  }
}

/** Only accept real images, never an HTML error page served with 200. */
function sniff(b: Uint8Array, header: string): string | null {
  const h = header.toLowerCase();
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b[0] === 0xff && b[1] === 0xd8) return "image/jpeg";
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) return "image/gif";
  if (b[0] === 0x00 && b[1] === 0x00 && (b[2] === 0x01 || b[2] === 0x02) && b[3] === 0x00) return "image/x-icon";
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45) return "image/webp";
  if (b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70) return "image/avif";
  const head = new TextDecoder().decode(b.slice(0, 512)).trimStart().toLowerCase();
  if (head.startsWith("<svg") || (head.startsWith("<?xml") && head.includes("<svg")) || h.includes("svg")) {
    return head.includes("<svg") && !head.includes("<html") ? "image/svg+xml" : null;
  }
  return null;
}

/** Google returns its own grey globe (with a 404) for unknown sites; DDG 404s too. */
async function google(host: string) {
  return grab(`https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=128`);
}
async function ddg(host: string) {
  return grab(`https://icons.duckduckgo.com/ip3/${encodeURIComponent(host)}.ico`);
}

/** Read the homepage and pick the largest declared icon. */
async function declared(host: string): Promise<Hit | null> {
  let html = "";
  let base = `https://${host}/`;
  try {
    const res = await fetch(base, {
      headers: { "user-agent": UA, accept: "text/html" },
      redirect: "follow",
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    base = res.url || base;
    const reader = res.body?.getReader();
    if (!reader) return null;
    const dec = new TextDecoder();
    while (html.length < 200_000) {
      const { done, value } = await reader.read();
      if (done) break;
      html += dec.decode(value, { stream: true });
      if (/<\/head>/i.test(html)) break;
    }
    reader.cancel().catch(() => {});
  } catch {
    return null;
  }
  const links: { href: string; score: number }[] = [];
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    const rel = /rel\s*=\s*["']?([^"'>]+)/i.exec(tag)?.[1]?.toLowerCase() ?? "";
    if (!/\bicon\b|apple-touch-icon/.test(rel)) continue;
    const href = /href\s*=\s*["']?([^"'\s>]+)/i.exec(tag)?.[1];
    if (!href || href.startsWith("data:")) continue;
    const size = Number(/sizes\s*=\s*["']?(\d+)/i.exec(tag)?.[1] ?? 0);
    const svg = /\.svg(\?|$)/i.test(href) || /image\/svg/i.test(tag);
    const score = (rel.includes("apple-touch") ? 180 : size || 32) + (svg ? 500 : 0);
    try {
      links.push({ href: new URL(href.replace(/&amp;/g, "&"), base).toString(), score });
    } catch {
      /* skip bad href */
    }
  }
  links.sort((a, b) => b.score - a.score);
  for (const l of links.slice(0, 4)) {
    if (!/^https?:/.test(l.href)) continue;
    const hit = await grab(l.href);
    if (hit) return hit;
  }
  return null;
}

/**
 * Run every source at once and return the best one that succeeds, without
 * waiting on slower, lower ranked sources once a higher ranked one is in.
 * Google answers in ~100ms for almost every live site, so most requests
 * finish as soon as Google does.
 */
function best(tasks: (() => Promise<Hit | null>)[]): Promise<Hit | null> {
  return new Promise((resolve) => {
    const results: (Hit | null | undefined)[] = tasks.map(() => undefined);
    const settle = () => {
      for (const r of results) {
        if (r === undefined) return; // a higher ranked source is still running
        if (r) return resolve(r);
      }
      resolve(null);
    };
    tasks.forEach((t, i) =>
      t()
        .catch(() => null)
        .then((r) => {
          results[i] = r;
          settle();
        }),
    );
  });
}

async function find(domain: string): Promise<Hit | null> {
  const www = `www.${domain}`;
  const fast = await best([() => google(domain), () => ddg(domain)]);
  if (fast) return fast;
  return best([
    () => declared(domain),
    () => declared(www),
    () => grab(`https://${domain}/favicon.ico`),
    () => grab(`https://${www}/favicon.ico`),
    () => google(www),
    () => grab(`https://${domain}/apple-touch-icon.png`),
    () => grab(`https://icon.horse/icon/${domain}`),
  ]);
}

export async function GET(req: Request) {
  const raw = new URL(req.url).searchParams.get("d") ?? "";
  const domain = normalizeDomain(raw.slice(0, 300));
  if (!isValidDomain(domain)) return new Response("Invalid domain", { status: 400 });

  const cached = memo.get(domain);
  let hit: Hit | null;
  if (cached !== undefined && (cached === null || Date.now() - cached.at < MEMO_TTL)) {
    hit = cached;
  } else {
    hit = await find(domain);
    if (memo.size > 2000) memo.clear();
    memo.set(domain, hit ? { ...hit, at: Date.now() } : null);
  }

  if (!hit) {
    return new Response(null, {
      status: 404,
      headers: { "cache-control": "public, max-age=3600, s-maxage=86400" },
    });
  }
  return new Response(hit.body, {
    headers: {
      "content-type": hit.type,
      "cache-control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000",
      "x-content-type-options": "nosniff",
      "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
