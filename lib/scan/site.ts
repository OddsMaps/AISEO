import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

/**
 * Reads the visitor's homepage just enough to learn the business name, the
 * city and the phone number. Used only to find the right Google Business
 * Profile. Reads at most 400 KB and gives up after 5 seconds.
 */

const UA = "Mozilla/5.0 (compatible; RoarScan/1.0; +https://roarvisibility.com)";
const MAX_BYTES = 400_000;

export interface SiteIdentity {
  /** Best guess at the business name. */
  name: string;
  /** Other names worth trying (title segments, schema name). */
  altNames: string[];
  city?: string;
  phone?: string;
}

function isPrivateIp(ip: string): boolean {
  if (isIP(ip) === 6) {
    const l = ip.toLowerCase();
    return l === "::1" || l.startsWith("fc") || l.startsWith("fd") || l.startsWith("fe80") || l.startsWith("::ffff:127.") || l === "::";
  }
  const [a, b] = ip.split(".").map(Number);
  return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127);
}

/** Refuse hosts that point at private or local addresses. */
async function isPublicHost(host: string): Promise<boolean> {
  try {
    const addrs = await lookup(host, { all: true });
    return addrs.length > 0 && addrs.every((a) => !isPrivateIp(a.address));
  } catch {
    return false;
  }
}

async function readHtml(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: { "user-agent": UA, accept: "text/html" },
      redirect: "follow",
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    if (!res.ok || !res.body) return null;
    if (!(res.headers.get("content-type") ?? "text/html").includes("html")) return null;
    const reader = res.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (size < MAX_BYTES) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      size += value.byteLength;
    }
    reader.cancel().catch(() => {});
    return new TextDecoder().decode(Buffer.concat(chunks));
  } catch {
    return null;
  }
}

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#0?39;|&apos;|&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&#8211;|&#8212;|&ndash;|&mdash;/g, "-")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function meta(html: string, prop: string): string | undefined {
  const re = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  const content = tag?.match(/content=["']([^"']*)["']/i)?.[1];
  return content ? decode(content) : undefined;
}

type Json = Record<string, unknown>;

function* walk(node: unknown): Generator<Json> {
  if (Array.isArray(node)) for (const n of node) yield* walk(n);
  else if (node && typeof node === "object") {
    const o = node as Json;
    yield o;
    if (o["@graph"]) yield* walk(o["@graph"]);
  }
}

function fromJsonLd(html: string): { name?: string; city?: string; phone?: string } {
  const out: { name?: string; city?: string; phone?: string } = {};
  const blocks = html.match(/<script[^>]+application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi) ?? [];
  for (const block of blocks) {
    const body = block.replace(/^<script[^>]*>/i, "").replace(/<\/script>$/i, "");
    let data: unknown;
    try {
      data = JSON.parse(body);
    } catch {
      continue;
    }
    for (const o of walk(data)) {
      const type = ([] as unknown[]).concat(o["@type"] ?? []).join(" ");
      if (!/Business|Organization|Store|Dealer|Clinic|Dentist|Restaurant|Spa|Physician|Service|Office|Agency/i.test(type)) continue;
      if (!out.name && typeof o.name === "string") out.name = decode(o.name);
      if (!out.phone && typeof o.telephone === "string") out.phone = o.telephone;
      const addr = o.address as Json | Json[] | undefined;
      const a = Array.isArray(addr) ? addr[0] : addr;
      if (!out.city && a && typeof a === "object" && typeof a.addressLocality === "string") out.city = a.addressLocality;
    }
  }
  return out;
}

/** "Joe's Plumbing | Best Plumber in Austin" -> ["Joe's Plumbing", "Best Plumber in Austin"] */
function titleParts(title: string): string[] {
  return title
    .split(/\s[|\-:·•]\s|\s\|\s?|\|/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 3 && s.length <= 60 && !/^(home|homepage|welcome)$/i.test(s));
}

/** "joesplumbing-austin.com" -> "joesplumbing austin" */
export function nameFromDomain(domain: string): string {
  return domain.split(".")[0].replace(/[-_]+/g, " ");
}

export async function readSiteIdentity(domain: string): Promise<SiteIdentity> {
  const fallback: SiteIdentity = { name: nameFromDomain(domain), altNames: [] };
  if (!(await isPublicHost(domain))) return fallback;
  const html = (await readHtml(`https://${domain}/`)) ?? (await readHtml(`https://www.${domain}/`));
  if (!html) return fallback;

  const ld = fromJsonLd(html);
  const site = meta(html, "og:site_name");
  const rawTitle = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
  const parts = rawTitle ? titleParts(decode(rawTitle)) : [];

  const names = [site, ld.name, ...parts].filter((n): n is string => !!n);
  const unique = [...new Set(names)];
  return {
    name: unique[0] ?? fallback.name,
    altNames: unique.slice(1, 3),
    city: ld.city,
    phone: ld.phone,
  };
}
