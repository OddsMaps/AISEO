export const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
};

export const sameSite = (url: string, domain: string) => {
  const h = hostOf(url);
  const d = domain.replace(/^www\./, "").toLowerCase();
  return h === d || h.endsWith(`.${d}`);
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Whole-word, case-insensitive brand match on any of its names. */
export function namesRegex(names: string[]): RegExp {
  const parts = names.filter(Boolean).map((n) => esc(n.trim()));
  return new RegExp(`(^|[^\\p{L}\\p{N}])(${parts.join("|")})(?=$|[^\\p{L}\\p{N}])`, "iu");
}

export const brandNames = (b: { name: string; domain: string; aliases?: string[] }) => [b.name, b.domain, ...(b.aliases ?? [])];

/** Wilson score lower bound (95%). Keeps one lucky or unlucky run from moving a verdict. */
export function wilsonLow(successes: number, n: number, z = 1.96): number {
  if (n === 0) return 0;
  const p = successes / n;
  const d = 1 + (z * z) / n;
  const c = p + (z * z) / (2 * n);
  const m = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  return Math.max(0, (c - m) / d);
}

export function wilsonHigh(successes: number, n: number, z = 1.96): number {
  if (n === 0) return 1;
  const p = successes / n;
  const d = 1 + (z * z) / n;
  const c = p + (z * z) / (2 * n);
  const m = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  return Math.min(1, (c + m) / d);
}

/** Runs async jobs with a concurrency cap. */
export async function pool<T, R>(items: T[], limit: number, fn: (item: T, i: number) => Promise<R>): Promise<R[]> {
  const out = new Array<R>(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  });
  await Promise.all(workers);
  return out;
}

export async function fetchText(url: string, init: RequestInit & { timeoutMs?: number } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), init.timeoutMs ?? 10_000);
  try {
    const res = await fetch(url, { redirect: "follow", ...init, signal: ctrl.signal });
    const text = await res.text();
    return { status: res.status, ok: res.ok, text, headers: res.headers, url: res.url };
  } finally {
    clearTimeout(timer);
  }
}
