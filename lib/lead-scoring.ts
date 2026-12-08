import type { PartialAnswers } from "./funnel-schema";

/**
 * Lead scoring and routing. Edit the weights and the QUALIFY rule here.
 * Default rule: budget >= $2K AND timeline <= 90 days.
 */
const WEIGHTS = {
  budget: { "Under $2K": 0, "$2K–5K": 20, "$5K–15K": 35, "$15K+": 45 },
  locations: { "1": 5, "2–5": 12, "6–20": 18, "20+": 22 },
  timeline: { ASAP: 20, "Within 30 days": 16, "Within 90 days": 10, "Just researching": 0 },
  role: { "Owner / Partner": 10, "GM / Director": 8, "Marketing Manager": 6, Agency: 6 },
  businessType: { "Car Dealership": 5, "Dealer Group": 6, Medspa: 5, "Plastic Surgery": 5, Dental: 5, "Other Cosmetic": 3, Other: 1 },
} as const;

export function scoreLead(a: PartialAnswers): number {
  let s = 0;
  for (const key of Object.keys(WEIGHTS) as (keyof typeof WEIGHTS)[]) {
    const v = a[key] as string | undefined;
    if (v) s += (WEIGHTS[key] as Record<string, number>)[v] ?? 0;
  }
  return Math.min(100, s);
}

export function isQualified(a: PartialAnswers): boolean {
  const budgetOk = !!a.budget && a.budget !== "Under $2K";
  const timelineOk = !!a.timeline && a.timeline !== "Just researching";
  return budgetOk && timelineOk;
}
