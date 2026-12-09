import { hashString } from "./normalize";

export const faviconSources = (domain: string) => [
  `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`,
  `https://icons.duckduckgo.com/ip3/${encodeURIComponent(domain)}.ico`,
];

const MONO_COLORS = ["#f55200", "#4d4848", "#f55200", "#f55200", "#8a2e00", "#1a1a1a", "#4d4848"];

export function monogram(domain: string) {
  return {
    letter: (domain[0] ?? "?").toUpperCase(),
    color: MONO_COLORS[hashString(domain) % MONO_COLORS.length],
  };
}

const cache = new Map<string, Promise<string | null>>();

function load(src: string, minWidth: number): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.referrerPolicy = "no-referrer";
    img.decoding = "async";
    const t = setTimeout(() => resolve(false), 9000);
    img.onload = () => {
      clearTimeout(t);
      resolve(img.naturalWidth > minWidth || (img.naturalWidth === 0 && src.startsWith("/api/")));
    };
    img.onerror = () => {
      clearTimeout(t);
      resolve(false);
    };
    img.src = src;
  });
}

/**
 * Our own /api/favicon proxy does the heavy lifting (aggregators, the site's
 * link tags, /favicon.ico, www variants). If it is unreachable, fall back to
 * the aggregators directly. Resolves null only when nothing real exists, and
 * the caller shows a lettermark.
 */
export function resolveFavicon(domain: string): Promise<string | null> {
  const hit = cache.get(domain);
  if (hit) return hit;
  const p = (async () => {
    const own = `/api/favicon?d=${encodeURIComponent(domain)}`;
    if (await load(own, 0)) return own;
    for (const src of faviconSources(domain)) if (await load(src, 16)) return src;
    return null;
  })();
  cache.set(domain, p);
  return p;
}
