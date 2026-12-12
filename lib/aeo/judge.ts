import { z } from "zod";
import { structured } from "./claude";
import type { AeoInput, EngineAnswer, JudgedAnswer, Question } from "./types";
import { brandNames, namesRegex, sameSite } from "./util";

/**
 * Step 4: mention, citation and recommendation, tracked separately.
 *  - mention: the answer names the brand (deterministic match)
 *  - citation: the engine used a page on the brand's site (deterministic)
 *  - recommendation: the answer tells the buyer to pick the brand (judged)
 * Step 5: competitors the engine added to its own searches that the buyer never typed.
 */
const Verdicts = z.object({
  verdicts: z.array(
    z.object({
      index: z.number().int(),
      recommendedBrands: z.array(z.string()),
      brandRecommended: z.boolean(),
      brandRank: z.number().int().nullable(),
      claimsAboutBrand: z.array(z.string()),
    }),
  ),
});

const SYSTEM = `You grade AI assistant answers for a brand visibility audit. For each answer:
- recommendedBrands: businesses or products the answer actually tells the buyer to choose or shortlist, in the order the answer ranks them. Not ones merely mentioned, criticised or used as a comparison.
- brandRecommended: true only if the answer recommends the target brand to this buyer.
- brandRank: the target brand's position in recommendedBrands (1 = first), or null.
- claimsAboutBrand: concrete factual statements the answer makes about the target brand (prices, plans, features, hours, locations, limitations). Quote them closely. Empty if none.
Be strict: a passing mention or a citation is not a recommendation.`;

export async function judgeQuestion(input: AeoInput, question: Question, answers: EngineAnswer[]): Promise<JudgedAnswer[]> {
  const brandRe = namesRegex(brandNames(input.brand));
  const rivalRes = input.competitors.map((c) => ({ name: c.name, re: namesRegex(brandNames(c)) }));
  const usable = answers.filter((a) => !a.error && a.text.trim());

  let verdicts: z.infer<typeof Verdicts>["verdicts"] = [];
  if (usable.length) {
    const out = await structured(
      Verdicts,
      SYSTEM,
      `Target brand: ${input.brand.name} (${input.brand.domain})${input.brand.aliases?.length ? `, also called ${input.brand.aliases.join(", ")}` : ""}
Known competitors: ${input.competitors.map((c) => c.name).join(", ")}
Buyer question: ${question.text}

${usable.map((a, i) => `<answer index="${i}" engine="${a.engine}">\n${a.text.slice(0, 12000)}\n</answer>`).join("\n\n")}`,
      "low",
    );
    verdicts = out.verdicts;
  }

  return answers.map((a) => {
    const i = usable.indexOf(a);
    const v = i >= 0 ? verdicts.find((x) => x.index === i) : undefined;
    const searchText = a.searchQueries.join(" \n ");
    const brandInSearch = brandRe.test(searchText);
    return {
      ...a,
      judgement: {
        mentioned: brandRe.test(a.text),
        cited: a.citations.some((c) => sameSite(c.url, input.brand.domain)),
        recommended: !!v?.brandRecommended,
        rank: v?.brandRecommended ? v.brandRank : null,
        recommendedBrands: v?.recommendedBrands ?? [],
        claims: v?.claimsAboutBrand ?? [],
      },
      competitorsInjected: brandInSearch
        ? []
        : rivalRes.filter((r) => r.re.test(searchText) && !r.re.test(question.text)).map((r) => r.name),
    };
  });
}
