import type { CrawlCheck } from "./types";
import { fetchText } from "./util";

/**
 * Step 9: can AI even read the site? Zero cost, no API keys, safe to run on
 * every visitor scan. Checks robots.txt per AI crawler, whether a CDN or
 * firewall treats AI user agents differently from a browser, whether the page
 * has real content without JavaScript, the sitemap, noindex and llms.txt.
 */
export const AI_CRAWLERS = [
  { ua: "OAI-SearchBot", who: "ChatGPT search", critical: true },
  { ua: "ChatGPT-User", who: "ChatGPT browsing", critical: true },
  { ua: "GPTBot", who: "OpenAI training", critical: false },
  { ua: "Claude-SearchBot", who: "Claude search", critical: true },
  { ua: "Claude-User", who: "Claude browsing", critical: true },
  { ua: "ClaudeBot", who: "Anthropic training", critical: false },
  { ua: "PerplexityBot", who: "Perplexity search", critical: true },
  { ua: "Perplexity-User", who: "Perplexity browsing", critical: true },
  { ua: "Google-Extended", who: "Gemini grounding and training", critical: false },
  { ua: "Bingbot", who: "Bing and Copilot (also feeds ChatGPT search)", critical: true },
  { ua: "Applebot-Extended", who: "Apple Intelligence", critical: false },
] as const;

const BROWSER_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const botUa = (name: string) => `Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ${name}/1.0; +https://example.com/bot)`;

interface Group {
  agents: string[];
  rules: { allow: boolean; path: string }[];
}

export function parseRobots(txt: string): { groups: Group[]; sitemaps: string[] } {
  const groups: Group[] = [];
  const sitemaps: string[] = [];
  let cur: Group | null = null;
  let lastWasAgent = false;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const val = m[2].trim();
    if (key === "user-agent") {
      if (!cur || !lastWasAgent) groups.push((cur = { agents: [], rules: [] }));
      cur.agents.push(val.toLowerCase());
      lastWasAgent = true;
    } else {
      lastWasAgent = false;
      if (key === "sitemap") sitemaps.push(val);
      else if (cur && (key === "allow" || key === "disallow")) cur.rules.push({ allow: key === "allow", path: val });
    }
  }
  return { groups, sitemaps };
}

/** RFC 9309: most specific matching group wins; longest matching path wins; empty Disallow allows all. */
export function isAllowed(groups: Group[], ua: string, path = "/"): boolean {
  const name = ua.toLowerCase();
  const own = groups.filter((g) => g.agents.some((a) => a !== "*" && name.startsWith(a)));
  const pick = own.length ? own : groups.filter((g) => g.agents.includes("*"));
  const rules = pick.flatMap((g) => g.rules).filter((r) => r.path && matches(r.path, path));
  if (!rules.length) return true;
  rules.sort((a, b) => b.path.length - a.path.length || Number(b.allow) - Number(a.allow));
  return rules[0].allow;
}

function matches(rule: string, path: string) {
  const re = new RegExp(`^${rule.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$")}`);
  return re.test(path);
}

const visibleWords = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .split(/\s+/)
    .filter((w) => /\p{L}{2,}/u.test(w)).length;

const challenged = (status: number, text: string, headers: Headers) =>
  headers.get("cf-mitigated") === "challenge" || ((status === 403 || status === 503) && /just a moment|attention required|captcha|access denied/i.test(text));

export async function checkCrawlability(domain: string): Promise<CrawlCheck[]> {
  const origin = `https://${domain.replace(/^https?:\/\//, "").replace(/\/.*$/, "")}`;
  const checks: CrawlCheck[] = [];

  // robots.txt
  const robots = await fetchText(`${origin}/robots.txt`, { headers: { "user-agent": BROWSER_UA } }).catch(() => null);
  const parsed = robots?.ok ? parseRobots(robots.text) : { groups: [], sitemaps: [] };
  for (const c of AI_CRAWLERS) {
    const ok = isAllowed(parsed.groups, c.ua, "/");
    checks.push({
      id: `robots:${c.ua}`,
      label: `robots.txt lets ${c.ua} in (${c.who})`,
      ok,
      severity: ok ? "low" : c.critical ? "critical" : "medium",
      detail: ok ? "Allowed." : `robots.txt blocks ${c.ua} from the homepage. ${c.critical ? "This engine cannot read the site when it answers buyers." : "Blocks training use only; answers are unaffected."}`,
    });
  }

  // Homepage as a browser vs as AI crawlers
  const home = await fetchText(origin, { headers: { "user-agent": BROWSER_UA }, timeoutMs: 15_000 }).catch((e: Error) => ({ status: 0, ok: false, text: "", headers: new Headers(), url: origin, err: e.message }));
  checks.push({
    id: "home:reachable",
    label: "Homepage loads",
    ok: home.ok,
    severity: home.ok ? "low" : "critical",
    detail: home.ok ? `HTTP ${home.status}.` : `HTTP ${home.status || "no response"}. Nothing else matters until the homepage loads.`,
  });

  if (home.ok) {
    const blocked: string[] = [];
    for (const name of ["OAI-SearchBot", "ChatGPT-User", "Claude-User", "PerplexityBot"]) {
      const r = await fetchText(origin, { headers: { "user-agent": botUa(name) }, timeoutMs: 12_000 }).catch(() => null);
      if (!r || !r.ok || challenged(r.status, r.text, r.headers)) blocked.push(`${name} (${r ? `HTTP ${r.status}` : "no response"})`);
    }
    checks.push({
      id: "cdn:ai-agents",
      label: "CDN or firewall serves AI crawlers like a browser",
      ok: blocked.length === 0,
      severity: blocked.length ? "critical" : "low",
      detail: blocked.length ? `Served normally to a browser but refused for ${blocked.join(", ")}. Check Cloudflare bot rules / WAF.` : "Same response for AI crawler user agents.",
    });

    const words = visibleWords(home.text);
    checks.push({
      id: "render:no-js",
      label: "Content is in the HTML without JavaScript",
      ok: words >= 150,
      severity: words >= 150 ? "low" : words < 40 ? "critical" : "high",
      detail: `${words} words readable without running JavaScript. AI crawlers mostly do not run JavaScript${words < 150 ? ", so most of this page is invisible to them. Server-render or pre-render it." : "."}`,
    });

    const metaNoindex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(home.text);
    const headerNoindex = /noindex/i.test(home.headers.get("x-robots-tag") ?? "");
    checks.push({
      id: "index:noindex",
      label: "Homepage is indexable",
      ok: !metaNoindex && !headerNoindex,
      severity: metaNoindex || headerNoindex ? "critical" : "low",
      detail: metaNoindex || headerNoindex ? "A noindex tag or header keeps search-backed AI engines from listing the page." : "No noindex.",
    });

    const hasSchema = /application\/ld\+json/i.test(home.text);
    checks.push({
      id: "schema:jsonld",
      label: "Structured data (JSON-LD) on the homepage",
      ok: hasSchema,
      severity: hasSchema ? "low" : "medium",
      detail: hasSchema ? "Found JSON-LD." : "No JSON-LD. Organization / LocalBusiness / Product schema helps engines pin down facts.",
    });
  }

  // Sitemap
  const sitemapUrl = parsed.sitemaps[0] ?? `${origin}/sitemap.xml`;
  const sm = await fetchText(sitemapUrl, { headers: { "user-agent": BROWSER_UA } }).catch(() => null);
  const smOk = !!sm?.ok && /<(urlset|sitemapindex)/i.test(sm.text);
  checks.push({
    id: "sitemap",
    label: "XML sitemap",
    ok: smOk,
    severity: smOk ? "low" : "high",
    detail: smOk ? `Found at ${sitemapUrl}${parsed.sitemaps.length ? " (listed in robots.txt)" : ""}.` : "No sitemap found. Engines discover fewer pages, and slower.",
  });

  // llms.txt (nice to have)
  const llms = await fetchText(`${origin}/llms.txt`, { headers: { "user-agent": BROWSER_UA } }).catch(() => null);
  const llmsOk = !!llms?.ok && !/<html/i.test(llms.text.slice(0, 500));
  checks.push({
    id: "llms.txt",
    label: "llms.txt",
    ok: llmsOk,
    severity: "low",
    detail: llmsOk ? "Present." : "Missing. Low impact, but a cheap way to hand AI a clean map of the site.",
  });

  return checks;
}

/** Sitemap URLs for the coverage step (step 7). Follows one level of sitemap index. */
export async function sitemapUrls(domain: string, limit = 300): Promise<string[]> {
  const origin = `https://${domain}`;
  const robots = await fetchText(`${origin}/robots.txt`).catch(() => null);
  const first = (robots?.ok ? parseRobots(robots.text).sitemaps[0] : undefined) ?? `${origin}/sitemap.xml`;
  const locs = async (u: string) => {
    const r = await fetchText(u).catch(() => null);
    return r?.ok ? [...r.text.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1]) : [];
  };
  const top = await locs(first);
  const nested = top.filter((u) => /\.xml(\?|$)/i.test(u));
  if (!nested.length) return top.slice(0, limit);
  const out: string[] = [];
  for (const u of nested.slice(0, 10)) {
    out.push(...(await locs(u)));
    if (out.length >= limit) break;
  }
  return out.slice(0, limit);
}
