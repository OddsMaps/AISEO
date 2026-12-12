import { z } from "zod";
import { structured } from "./claude";
import { sitemapUrls } from "./crawl";
import type { AeoInput, CoverageGap, Question, QuestionStats } from "./types";
import { fetchText, pool } from "./util";

/**
 * Step 7: before writing anything new, check the pages that already exist.
 * For each question we are not winning: is there a page that answers that
 * exact question, is it current, can AI find it? Usually the fix is updating
 * a page, not another blog post.
 */
const Matches = z.object({
  matches: z.array(
    z.object({
      questionId: z.string(),
      bestPage: z.string().nullable(),
      verdict: z.enum(["answered", "stale", "partial", "missing"]),
      note: z.string(),
    }),
  ),
});

async function pageIndex(domain: string, max = 80) {
  const urls = await sitemapUrls(domain, max);
  return pool(urls, 6, async (url) => {
    const r = await fetchText(url, { timeoutMs: 10_000 }).catch(() => null);
    if (!r?.ok) return { url, title: "", description: "", year: null as number | null };
    const title = r.text.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() ?? "";
    const description = r.text.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i)?.[1] ?? "";
    const modified = r.text.match(/"dateModified"\s*:\s*"(\d{4})/)?.[1] ?? r.headers.get("last-modified")?.match(/\d{4}/)?.[0];
    return { url, title, description: description.slice(0, 200), year: modified ? Number(modified) : null };
  });
}

export async function checkCoverage(input: AeoInput, questions: Question[], stats: QuestionStats[]): Promise<CoverageGap[]> {
  const weak = stats.filter((s) => s.status !== "winning").map((s) => questions.find((q) => q.id === s.questionId)!).filter((q) => q && !q.persona);
  if (!weak.length) return [];
  const pages = await pageIndex(input.brand.domain);
  const year = new Date().getFullYear();
  const out = await structured(
    Matches,
    `You audit whether a website already has a page that directly answers each buyer question.
verdict: "answered" = a page clearly answers this exact question; "partial" = a page touches it but would not satisfy the buyer; "stale" = the right page exists but looks out of date (last updated before ${year - 1}, or old prices/years); "missing" = no page answers it.
bestPage: the single best URL from the list, or null. note: one sentence on what to change.`,
    `Site: ${input.brand.domain} (${input.category})
Pages (url | title | description | last updated year):
${pages.map((p) => `${p.url} | ${p.title} | ${p.description} | ${p.year ?? "?"}`).join("\n") || "(no sitemap pages found)"}

Questions:
${weak.map((q) => `${q.id}: ${q.text}`).join("\n")}`,
    "medium",
  );
  return out.matches
    .map((m) => ({ ...m, question: questions.find((q) => q.id === m.questionId)?.text ?? "" }))
    .filter((m) => m.question);
}
