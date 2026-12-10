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
  /** Full street address from the site's business schema, if any. */
  address?: string;
  /** schema.org @type values found on business entities, e.g. "Dentist". */
  schemaTypes: string[];
  /** Whether the homepage could be read at all. */
  read: boolean;
  /** Local signals found on the homepage. */
  signals: {
    mapsLink: boolean;
    businessSchema: boolean;
    phone: boolean;
    address: boolean;
    hours: boolean;
  };
  /** Rating the business publishes in its own AggregateRating schema. */
  selfRating?: { rating: number; count: number };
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

interface LdInfo {
  name?: string;
  city?: string;
  phone?: string;
  address?: string;
  types: string[];
  hours: boolean;
  rating?: { rating: number; count: number };
}

const BUSINESS_TYPE = /Business|Organization|Store|Dealer|Clinic|Dentist|Restaurant|Spa|Physician|Service|Office|Agency|Salon|Contractor|Plumber|Electrician|Attorney|Hotel|Shop|Center|Practice/i;

function fromJsonLd(html: string): LdInfo {
  const out: LdInfo = { types: [], hours: false };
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
      const types = ([] as unknown[]).concat(o["@type"] ?? []).filter((t): t is string => typeof t === "string");
      if (!types.some((t) => BUSINESS_TYPE.test(t)) || types.includes("WebSite") || types.includes("WebPage")) continue;
      out.types.push(...types);
      if (!out.name && typeof o.name === "string") out.name = decode(o.name);
      if (!out.phone && typeof o.telephone === "string") out.phone = o.telephone;
      if (o.openingHours || o.openingHoursSpecification) out.hours = true;
      const addr = o.address as Json | Json[] | string | undefined;
      const a = Array.isArray(addr) ? addr[0] : addr;
      if (typeof a === "string" && !out.address) out.address = a;
      else if (a && typeof a === "object") {
        if (!out.city && typeof a.addressLocality === "string") out.city = a.addressLocality;
        if (!out.address) {
          const parts = [a.streetAddress, a.addressLocality, a.addressRegion, a.postalCode].filter((x) => typeof x === "string" && x);
          if (parts.length >= 2) out.address = parts.join(", ");
        }
      }
      const agg = o.aggregateRating as Json | undefined;
      if (!out.rating && agg && typeof agg === "object") {
        const rating = Number(agg.ratingValue);
        const count = Number(agg.reviewCount ?? agg.ratingCount ?? 0);
        const best = Number(agg.bestRating ?? 5) || 5;
        if (rating > 0 && count > 0) out.rating = { rating: Math.round((rating / best) * 5 * 10) / 10, count };
      }
    }
  }
  out.types = [...new Set(out.types)];
  return out;
}

const MAPS_LINK = /(?:google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps|g\.page\/|business\.google\.com|google\.com\/maps\/embed|g\.co\/kgs)/i;
const STREET = /\b\d{1,6}\s+(?:[A-Z][\w.'-]*\s){1,4}(?:St|Street|Ave|Avenue|Rd|Road|Blvd|Boulevard|Dr|Drive|Ln|Lane|Way|Pkwy|Parkway|Hwy|Highway|Ct|Court|Pl|Place|Sq|Square|Ter|Terrace|Cir|Circle)\b/;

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
  const fallback: SiteIdentity = {
    name: nameFromDomain(domain),
    altNames: [],
    schemaTypes: [],
    read: false,
    signals: { mapsLink: false, businessSchema: false, phone: false, address: false, hours: false },
  };
  if (!(await isPublicHost(domain))) return fallback;
  const html = (await readHtml(`https://${domain}/`)) ?? (await readHtml(`https://www.${domain}/`));
  if (!html) return fallback;

  const ld = fromJsonLd(html);
  const site = meta(html, "og:site_name");
  const rawTitle = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
  const parts = rawTitle ? titleParts(decode(rawTitle)) : [];
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");

  const names = [ld.name, site, ...parts].filter((n): n is string => !!n);
  const unique = [...new Set(names)];
  return {
    name: unique[0] ?? fallback.name,
    altNames: unique.slice(1, 3),
    city: ld.city,
    phone: ld.phone,
    address: ld.address,
    schemaTypes: ld.types,
    read: true,
    signals: {
      mapsLink: MAPS_LINK.test(html),
      businessSchema: ld.types.length > 0,
      phone: !!ld.phone || /href=["']tel:/i.test(html),
      address: !!ld.address || STREET.test(text),
      hours: ld.hours || /\b(?:hours|open)\b[^.]{0,80}\b\d{1,2}(?::\d{2})?\s?(?:am|pm)\b/i.test(text),
    },
    selfRating: ld.rating,
  };
}
