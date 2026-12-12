import type { AeoInput, JudgedAnswer, Question, QuestionStats } from "./types";
import { wilsonHigh, wilsonLow } from "./util";

/**
 * Step 3's rule, made numeric: answers change between runs, so a verdict only
 * counts when it holds across runs and engines. "losing" means even the
 * optimistic bound of the recommendation rate is low; "winning" means even the
 * pessimistic bound is high.
 */
export function questionStats(input: AeoInput, questions: Question[], answers: JudgedAnswer[]): QuestionStats[] {
  return questions.map((q) => {
    const rows = answers.filter((a) => a.questionId === q.id && !a.error);
    const n = rows.length;
    const rec = rows.filter((a) => a.judgement.recommended).length;
    const byEngine: QuestionStats["byEngine"] = {};
    for (const a of rows) {
      const e = (byEngine[a.engine] ??= { runs: 0, recommended: 0 });
      e.runs++;
      if (a.judgement.recommended) e.recommended++;
    }
    const rivals = new Map<string, number>();
    const self = input.brand.name.toLowerCase();
    for (const a of rows) for (const b of new Set(a.judgement.recommendedBrands.map((x) => x.trim()))) if (b.toLowerCase() !== self) rivals.set(b, (rivals.get(b) ?? 0) + 1);
    const low = wilsonLow(rec, n);
    const high = wilsonHigh(rec, n);
    const mentionRate = n ? rows.filter((a) => a.judgement.mentioned).length / n : 0;
    return {
      questionId: q.id,
      runs: n,
      mentionRate,
      citationRate: n ? rows.filter((a) => a.judgement.cited).length / n : 0,
      recommendationRate: n ? rec / n : 0,
      recommendationLow: low,
      byEngine,
      topRivals: [...rivals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, c]) => ({ name, rate: c / Math.max(1, n) })),
      status: n === 0 ? "absent" : low >= 0.5 ? "winning" : high < 0.5 ? (mentionRate === 0 ? "absent" : "losing") : "contested",
    };
  });
}
