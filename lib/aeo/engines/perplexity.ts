import type { Citation } from "../types";
import { type Ask, BUYER_SYSTEM, postJson } from "./shared";

/**
 * Perplexity Sonar. A measurement target. Reads PERPLEXITY_API_KEY; model via AEO_PERPLEXITY_MODEL.
 * Sonar does not expose its search queries, only the results it used.
 */
const MODEL = process.env.AEO_PERPLEXITY_MODEL ?? "sonar";

interface SonarResponse {
  choices?: { message?: { content?: string } }[];
  citations?: string[];
  search_results?: { url?: string; title?: string }[];
}

export const askPerplexity: Ask = async (question, run) => {
  const data = await postJson<SonarResponse>(
    "https://api.perplexity.ai/chat/completions",
    { model: MODEL, messages: [{ role: "system", content: BUYER_SYSTEM }, { role: "user", content: question.text }] },
    { authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}` },
  );
  const citations: Citation[] = [
    ...(data.search_results ?? []).filter((r) => r.url).map((r) => ({ url: r.url!, title: r.title })),
    ...(data.citations ?? []).map((url) => ({ url })),
  ];
  return { engine: "perplexity", questionId: question.id, run, text: data.choices?.[0]?.message?.content ?? "", citations, searchQueries: [] };
};
