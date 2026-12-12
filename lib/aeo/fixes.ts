import type { AeoReport, Fix, Question } from "./types";
import { sameSite } from "./util";

/**
 * Step 10: rank every fix by how many buying questions it affects, weighted by
 * how close each question is to a purchase. Each fix carries the questions it
 * touches, the evidence and the exact page or source to change. Ship the top
 * 3, measure, then come back.
 */
export function rankFixes(r: Omit<AeoReport, "fixes">): Fix[] {
  const qs = new Map<string, Question>(r.questions.map((q) => [q.id, q]));
  const weight = (ids: string[]) => ids.reduce((s, id) => s + (qs.get(id)?.intent ?? 1), 0);
  const notWinning = r.stats.filter((s) => s.status !== "winning").map((s) => s.questionId);
  const fixes: Fix[] = [];

  // Crawl blockers touch every question the brand is not already winning.
  for (const c of r.crawl.filter((c) => !c.ok && (c.severity === "critical" || c.severity === "high"))) {
    fixes.push({
      id: `crawl:${c.id}`,
      title: `Fix: ${c.label}`,
      type: "crawl",
      questionIds: notWinning,
      impact: weight(notWinning) * (c.severity === "critical" ? 2 : 1),
      evidence: [c.detail],
      target: c.id.startsWith("robots") ? `https://${r.input.brand.domain}/robots.txt` : `https://${r.input.brand.domain}/`,
    });
  }

  for (const w of r.wrongFacts) {
    const own = w.likelySources.filter((u) => sameSite(u, r.input.brand.domain));
    fixes.push({
      id: `fact:${w.factKey}`,
      title: `Correct "${w.factKey}": AI says "${w.claim}", truth is "${w.truth}"`,
      type: "wrong_fact",
      questionIds: w.questionIds,
      // Wrong facts poison every answer that repeats them: weight double.
      impact: weight(w.questionIds) * 2,
      evidence: [`Seen in ${w.engines.join(", ")}`, ...w.likelySources.map((u) => `Likely source: ${u}`)],
      target: own[0] ?? w.likelySources[0] ?? "Ask the publisher to update",
    });
  }

  const byPage = new Map<string, string[]>();
  for (const g of r.coverage) {
    if (g.verdict === "answered") continue;
    const key = g.bestPage && g.verdict !== "missing" ? `update:${g.bestPage}` : `new:${g.questionId}`;
    byPage.set(key, [...(byPage.get(key) ?? []), g.questionId]);
  }
  for (const [key, ids] of byPage) {
    const isNew = key.startsWith("new:");
    const notes = r.coverage.filter((g) => ids.includes(g.questionId)).map((g) => `${g.question}: ${g.note}`);
    fixes.push({
      id: key,
      title: isNew ? `New page for: ${notes[0]?.split(":")[0]}` : `Update ${key.slice(7)}`,
      type: isNew ? "new_page" : "page_update",
      questionIds: ids,
      // Updating a page that already exists is faster and usually works better.
      impact: weight(ids) * (isNew ? 0.8 : 1.2),
      evidence: notes,
      target: isNew ? `https://${r.input.brand.domain}/` : key.slice(7),
    });
  }

  for (const s of r.sources.filter((s) => s.brandListed !== true).slice(0, 15)) {
    fixes.push({
      id: `outreach:${s.url}`,
      title: `Get listed on ${s.domain} (${s.kind})`,
      type: "outreach",
      questionIds: s.questions,
      impact: weight(s.questions) * Math.min(2, 0.6 + s.hits / 6),
      evidence: [`Cited ${s.hits}x in answers that recommended rivals`, s.rivalsListed.length ? `Rivals on page: ${s.rivalsListed.join(", ")}` : "", s.howToGetAdded ?? ""].filter(Boolean),
      target: s.url,
    });
  }

  // Step 11: losing pricing / use-case questions usually want facts only the brand can publish.
  const factHungry = r.stats.filter((s) => s.status !== "winning" && ["pricing", "use_case"].includes(qs.get(s.questionId)?.bucket ?? "")).map((s) => s.questionId);
  if (factHungry.length >= 3) {
    fixes.push({
      id: "unique-facts",
      title: "Publish what only you can say: exact pricing or ranges, plan limits, real customer numbers, timelines",
      type: "unique_facts",
      questionIds: factHungry,
      impact: weight(factHungry) * 0.9,
      evidence: ["AI quotes specific facts it cannot find anywhere else; generic guides get skipped."],
      target: `https://${r.input.brand.domain}/`,
    });
  }

  return fixes.sort((a, b) => b.impact - a.impact);
}
