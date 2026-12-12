import { z } from "zod";
import { structured } from "./claude";
import type { AeoInput, EngineId, JudgedAnswer, WrongFact } from "./types";
import { hostOf } from "./util";

/**
 * Step 8: what AI gets wrong about the brand (old pricing, retired plans,
 * missing features, a rival's limitation pinned on us), and the pages it
 * likely took it from.
 */
const Errors = z.object({
  errors: z.array(z.object({ claimIndex: z.number().int(), factKey: z.string(), truth: z.string() })),
});

export async function findWrongFacts(input: AeoInput, answers: JudgedAnswer[]): Promise<WrongFact[]> {
  const facts = input.facts ?? {};
  const claims: { claim: string; engine: EngineId; questionId: string; sources: string[] }[] = [];
  for (const a of answers) for (const c of a.judgement.claims) claims.push({ claim: c, engine: a.engine, questionId: a.questionId, sources: a.citations.map((x) => x.url) });
  if (!claims.length || !Object.keys(facts).length) return [];

  const unique = [...new Set(claims.map((c) => c.claim))].slice(0, 300);
  const out = await structured(
    Errors,
    "You fact-check statements AI assistants made about a business against the business's own signed-off fact sheet. Flag a statement only when the fact sheet clearly contradicts it (wrong price, retired plan, wrong hours, wrong location, a feature or limitation that is not true). Ignore opinions and anything the sheet does not cover.",
    `Business: ${input.brand.name}\nFact sheet:\n${Object.entries(facts).map(([k, v]) => `- ${k}: ${v}`).join("\n")}\n\nStatements:\n${unique.map((c, i) => `${i}: ${c}`).join("\n")}`,
    "medium",
  );
  return out.errors
    .filter((e) => unique[e.claimIndex])
    .map((e) => {
      const hits = claims.filter((c) => c.claim === unique[e.claimIndex]);
      const srcCount = new Map<string, number>();
      for (const h of hits) for (const s of h.sources) srcCount.set(s, (srcCount.get(s) ?? 0) + 1);
      return {
        claim: unique[e.claimIndex],
        truth: e.truth,
        factKey: e.factKey,
        engines: [...new Set(hits.map((h) => h.engine))],
        questionIds: [...new Set(hits.map((h) => h.questionId))],
        likelySources: [...srcCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([u]) => u).filter((u) => hostOf(u)),
      };
    });
}
