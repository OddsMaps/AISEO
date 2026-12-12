import { z } from "zod";
import { structured } from "./claude";
import type { AeoInput, JudgedAnswer, Question, SourceTarget } from "./types";
import { brandNames, fetchText, hostOf, namesRegex, pool, sameSite } from "./util";

/**
 * Step 6: open every page AI cited in answers where a rival beat the brand.
 * The same few listicles, comparison pages and threads keep coming up; for
 * each one: who owns it, are we on it, and how to get added. That is the
 * outreach list.
 */
function kindOf(url: string): SourceTarget["kind"] {
  const h = hostOf(url);
  const p = url.toLowerCase();
  if (/reddit\.com|quora\.com|forum|community|discord/.test(h)) return "forum";
  if (/yelp\.|tripadvisor\.|trustpilot\.|g2\.com|capterra\.|realself\.|healthgrades\.|zocdoc\.|bbb\.org|cars\.com|dealerrater\./.test(h)) return "review_site";
  if (/yellowpages|angi\.|thumbtack|houzz|nextdoor|mapquest|foursquare/.test(h)) return "directory";
  if (/\bvs\b|-vs-|versus|compare|comparison|alternative/.test(p)) return "comparison";
  if (/best|top-\d+|top\d+|-top-|ranking|list/.test(p)) return "listicle";
  if (/news|times|post|journal|magazine|tribune|herald/.test(h)) return "news";
  return "other";
}

export function collectLosingSources(input: AeoInput, answers: JudgedAnswer[]): SourceTarget[] {
  const rivalDomains = input.competitors.map((c) => c.domain);
  const map = new Map<string, SourceTarget>();
  for (const a of answers) {
    if (a.error || a.judgement.recommended || !a.judgement.recommendedBrands.length) continue;
    for (const c of a.citations) {
      if (!c.url || sameSite(c.url, input.brand.domain) || rivalDomains.some((d) => sameSite(c.url, d))) continue;
      if (/vertexaisearch\.cloud\.google\.com/.test(c.url)) continue;
      const key = c.url.replace(/[?#].*$/, "").replace(/\/$/, "");
      const t = map.get(key) ?? { url: key, domain: hostOf(key), hits: 0, questions: [], rivalsListed: [], brandListed: null, kind: kindOf(key) };
      t.hits++;
      if (!t.questions.includes(a.questionId)) t.questions.push(a.questionId);
      map.set(key, t);
    }
  }
  return [...map.values()].sort((a, b) => b.questions.length - a.questions.length || b.hits - a.hits);
}

/** Fetch the top pages and check who is actually listed on them. Free (plain HTTP). */
export async function inspectSources(input: AeoInput, targets: SourceTarget[], top = 15): Promise<SourceTarget[]> {
  const brandRe = namesRegex(brandNames(input.brand));
  const rivals = input.competitors.map((c) => ({ name: c.name, re: namesRegex(brandNames(c)) }));
  const head = targets.slice(0, top);
  await pool(head, 4, async (t) => {
    const r = await fetchText(t.url, { headers: { "user-agent": "Mozilla/5.0 (compatible; ROAR-AEO/1.0)" }, timeoutMs: 12_000 }).catch(() => null);
    if (!r?.ok) return;
    const text = r.text.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " ");
    t.brandListed = brandRe.test(text);
    t.rivalsListed = rivals.filter((x) => x.re.test(text)).map((x) => x.name);
  });
  return targets;
}

const Plays = z.object({ plays: z.array(z.object({ url: z.string(), owner: z.string(), howToGetAdded: z.string() })) });

/** One short, specific outreach play per page. */
export async function outreachPlays(input: AeoInput, targets: SourceTarget[], top = 12): Promise<SourceTarget[]> {
  const head = targets.filter((t) => t.brandListed !== true).slice(0, top);
  if (!head.length) return targets;
  const out = await structured(
    Plays,
    "You plan outreach to get a business listed on pages AI assistants cite. Be concrete and brief: name the likely owner type (publisher, editor, community, platform) and the exact action (claim profile, pitch the editor with X, answer the thread with Y, submit for review). One or two sentences each.",
    `Business: ${input.brand.name} (${input.brand.domain}), ${input.category}\n\nPages:\n${head.map((t) => `- ${t.url} [${t.kind}] rivals on page: ${t.rivalsListed.join(", ") || "unknown"}`).join("\n")}`,
    "low",
  );
  for (const p of out.plays) {
    const t = targets.find((x) => x.url === p.url);
    if (t) Object.assign(t, { owner: p.owner, howToGetAdded: p.howToGetAdded });
  }
  return targets;
}

export const questionText = (qs: Question[], id: string) => qs.find((q) => q.id === id)?.text ?? id;
