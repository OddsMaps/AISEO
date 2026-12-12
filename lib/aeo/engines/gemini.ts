import type { Citation } from "../types";
import { type Ask, BUYER_SYSTEM, postJson } from "./shared";

/**
 * Gemini with Grounding with Google Search. A measurement target.
 * Reads GEMINI_API_KEY; model via AEO_GEMINI_MODEL.
 * Grounding URIs are Google redirect links, so the title (the source domain) is kept too.
 */
const MODEL = process.env.AEO_GEMINI_MODEL ?? "gemini-3.8-flash";

interface GeminiResponse {
  candidates?: {
    content?: { parts?: { text?: string }[] };
    groundingMetadata?: { webSearchQueries?: string[]; groundingChunks?: { web?: { uri?: string; title?: string } }[] };
  }[];
}

export const askGemini: Ask = async (question, run) => {
  const data = await postJson<GeminiResponse>(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      systemInstruction: { parts: [{ text: BUYER_SYSTEM }] },
      contents: [{ role: "user", parts: [{ text: question.text }] }],
      tools: [{ google_search: {} }],
    },
    { "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" },
  );
  const cand = data.candidates?.[0];
  const citations: Citation[] = (cand?.groundingMetadata?.groundingChunks ?? [])
    .map((c) => c.web)
    .filter((w): w is { uri: string; title?: string } => !!w?.uri)
    // Title is the real source domain; expose it as the URL host so domain matching works.
    .map((w) => ({ url: w.title && /^[\w.-]+\.[a-z]{2,}$/i.test(w.title) ? `https://${w.title}/` : w.uri, title: w.title }));
  return {
    engine: "gemini",
    questionId: question.id,
    run,
    text: (cand?.content?.parts ?? []).map((p) => p.text ?? "").join(""),
    citations,
    searchQueries: cand?.groundingMetadata?.webSearchQueries ?? [],
  };
};
