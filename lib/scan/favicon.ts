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
 * Race the direct Google icon (served from Google's CDN, usually instant)
 * against our own /api/favicon proxy, which covers every site Google misses
 * (aggregators, the site's link tags, /favicon.ico, www variants). Whichever
 * real icon arrives first wins. Resolves null only when nothing real exists,
 * and the caller shows a lettermark.
 */
export function resolveFavicon(domain: string): Promise<string | null> {
  const hit = cache.get(domain);
  if (hit) return hit;
  const own = `/api/favicon?d=${encodeURIComponent(domain)}`;
  const [direct, ddg] = faviconSources(domain);
  const p = new Promise<string | null>((resolve) => {
    let pending = 2;
    const fail = () => {
      if (--pending === 0) load(ddg, 16).then((ok) => resolve(ok ? ddg : null));
    };
    load(direct, 16).then((ok) => (ok ? resolve(direct) : fail()));
    load(own, 0).then((ok) => (ok ? resolve(own) : fail()));
  });
  cache.set(domain, p);
  return p;
}

/** Warm the cache before the debounce fires, so the icon is ready on time. */
export function prefetchFavicon(domain: string) {
  void resolveFavicon(domain);
}
