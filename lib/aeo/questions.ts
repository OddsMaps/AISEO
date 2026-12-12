import { z } from "zod";
import { structured } from "./claude";
import type { AeoInput, Bucket, Question } from "./types";

/**
 * Steps 1 and 2: the buying questions, then persona rewrites of the top ones.
 * No keywords: every question is something a buyer types into an AI right
 * before they pick a product.
 */
const BUCKETS: Bucket[] = ["best", "vs", "alternatives", "use_case", "pricing"];

const QuestionList = z.object({
  questions: z.array(
    z.object({
      text: z.string(),
      bucket: z.enum(["best", "vs", "alternatives", "use_case", "pricing"]),
      intent: z.number().int().min(1).max(5),
    }),
  ),
});

const SYSTEM = `You write the exact questions real buyers type into ChatGPT, Claude, Gemini and Perplexity in the last step before they choose a provider.
Rules:
- Natural sentences a person would actually ask an AI, never keyword strings.
- Every question is asked right before a purchase decision.
- Spread them across the five buckets: "best" (best [category] ...), "vs" ([brand] vs [competitor]), "alternatives" (alternatives to [competitor or brand]), "use_case" (a specific situation or need), "pricing" (cost, plans, value).
- Most questions must NOT name the brand; buyers usually don't know it yet. Only "vs" and some "alternatives" questions name it.
- intent: 5 = ready to buy today, 1 = early research.`;

export async function writeQuestions(input: AeoInput, count = 40): Promise<Question[]> {
  const n = Math.min(50, Math.max(30, count));
  const out = await structured(
    QuestionList,
    SYSTEM,
    `Brand: ${input.brand.name} (${input.brand.domain})
Category: ${input.category}${input.market ? `\nMarket: ${input.market}` : ""}
Competitors: ${input.competitors.map((c) => `${c.name} (${c.domain})`).join(", ")}

Write ${n} questions. At least ${Math.floor(n / 6)} per bucket. Include one "vs" question for each competitor.`,
    "medium",
  );
  const seen = new Set<string>();
  return out.questions
    .filter((q) => {
      const k = q.text.trim().toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .map((q, i) => ({ id: `q${String(i + 1).padStart(2, "0")}`, text: q.text.trim(), bucket: q.bucket, intent: q.intent }));
}

const Rewrites = z.object({
  rewrites: z.array(z.object({ baseId: z.string(), persona: z.string(), text: z.string() })),
});

/** Default buyer profiles when the client gives none: size, budget, location and urgency change who gets recommended. */
export function defaultPersonas(input: AeoInput): string[] {
  const where = input.market ?? "their city";
  return [
    `first-time buyer on a tight budget in ${where}`,
    `premium buyer who cares most about quality and reviews in ${where}`,
    `buyer who needs it this week and is comparing 2 to 3 options`,
  ];
}

export async function rewriteForPersonas(input: AeoInput, questions: Question[], top = 8): Promise<Question[]> {
  const personas = input.personas?.length ? input.personas : defaultPersonas(input);
  const picks = [...questions]
    .filter((q) => q.bucket === "best" || q.bucket === "use_case" || q.bucket === "pricing")
    .sort((a, b) => b.intent - a.intent)
    .slice(0, top);
  if (!picks.length) return [];
  const out = await structured(
    Rewrites,
    `Rewrite buyer questions so they carry a specific buyer's situation (size, budget, industry, location, urgency), the way that buyer would naturally ask an AI. Keep the original intent. One rewrite per question per persona.`,
    `Personas:\n${personas.map((p) => `- ${p}`).join("\n")}\n\nQuestions:\n${picks.map((q) => `${q.id}: ${q.text}`).join("\n")}`,
    "low",
  );
  const byId = new Map(picks.map((q) => [q.id, q]));
  return out.rewrites
    .filter((r) => byId.has(r.baseId))
    .map((r, i) => {
      const base = byId.get(r.baseId)!;
      return { id: `${base.id}p${i + 1}`, text: r.text.trim(), bucket: base.bucket, intent: base.intent, persona: r.persona, baseId: base.id };
    });
}

export { BUCKETS };
