import type { AeoReport } from "./types";
import { wilsonHigh, wilsonLow } from "./util";

/**
 * Step 14: rerun the same questions on the same engines with the same number
 * of runs, then compare. A change only counts when the confidence intervals
 * of the two runs do not overlap; everything else is reported as noise.
 */
export interface WeekDiff {
  comparable: boolean;
  reason?: string;
  gained: { question: string; from: number; to: number }[];
  lost: { question: string; from: number; to: number }[];
  noise: number;
  shareOfRecommendation: { from: number; to: number };
}

export function diffReports(prev: AeoReport, next: AeoReport): WeekDiff {
  const same =
    prev.runsPerEngine === next.runsPerEngine &&
    prev.engines.length === next.engines.length &&
    prev.engines.every((e) => next.engines.includes(e));
  const base = { gained: [], lost: [], noise: 0, shareOfRecommendation: { from: prev.summary.shareOfRecommendation, to: next.summary.shareOfRecommendation } };
  if (!same) return { comparable: false, reason: "Engines or runs per engine changed; rerun with the previous settings.", ...base };

  const out: WeekDiff = { comparable: true, ...base };
  const prevByText = new Map(prev.questions.map((q) => [q.text.toLowerCase(), q.id]));
  for (const q of next.questions) {
    const pid = prevByText.get(q.text.toLowerCase());
    if (!pid) continue;
    const a = prev.stats.find((s) => s.questionId === pid);
    const b = next.stats.find((s) => s.questionId === q.id);
    if (!a || !b || !a.runs || !b.runs) continue;
    const ra = Math.round(a.recommendationRate * a.runs);
    const rb = Math.round(b.recommendationRate * b.runs);
    const row = { question: q.text, from: a.recommendationRate, to: b.recommendationRate };
    if (wilsonLow(rb, b.runs) > wilsonHigh(ra, a.runs)) out.gained.push(row);
    else if (wilsonHigh(rb, b.runs) < wilsonLow(ra, a.runs)) out.lost.push(row);
    else if (a.recommendationRate !== b.recommendationRate) out.noise++;
  }
  return out;
}
