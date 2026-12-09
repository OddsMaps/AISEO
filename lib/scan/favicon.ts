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

/**
 * Try each source in turn. A source "fails" if it errors or returns the
 * generic default icon (naturalWidth <= 16). Resolves null for monogram.
 */
export function resolveFavicon(domain: string): Promise<string | null> {
  const sources = faviconSources(domain);
  return new Promise((resolve) => {
    const tryAt = (i: number) => {
      if (i >= sources.length) return resolve(null);
      const img = new Image();
      img.referrerPolicy = "no-referrer";
      img.onload = () => (img.naturalWidth > 16 ? resolve(sources[i]) : tryAt(i + 1));
      img.onerror = () => tryAt(i + 1);
      img.src = sources[i];
    };
    tryAt(0);
  });
}
