import type { Citation } from "../types";
import { type Ask, BUYER_SYSTEM, postJson } from "./shared";

/**
 * ChatGPT via the OpenAI Responses API with the web_search tool.
 * This is a measurement target (what ChatGPT tells buyers), not part of the
 * engine's own reasoning. Reads OPENAI_API_KEY; model via AEO_OPENAI_MODEL.
 */
const MODEL = process.env.AEO_OPENAI_MODEL ?? "gpt-6.3-astra";

interface OutputItem {
  type: string;
  action?: { type?: string; query?: string; queries?: string[]; sources?: { url?: string; title?: string }[] };
  content?: { type: string; text?: string; annotations?: { type: string; url?: string; title?: string }[] }[];
}

export const askChatGPT: Ask = async (question, run) => {
  const data = await postJson<{ output?: OutputItem[] }>(
    "https://api.openai.com/v1/responses",
    {
      model: MODEL,
      instructions: BUYER_SYSTEM,
      input: question.text,
      tools: [{ type: "web_search" }],
      include: ["web_search_call.action.sources"],
    },
    { authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
  );
  const searchQueries: string[] = [];
  const citations: Citation[] = [];
  const text: string[] = [];
  for (const item of data.output ?? []) {
    if (item.type === "web_search_call" && item.action) {
      if (item.action.query) searchQueries.push(item.action.query);
      for (const q of item.action.queries ?? []) searchQueries.push(q);
      for (const s of item.action.sources ?? []) if (s.url) citations.push({ url: s.url, title: s.title });
    }
    if (item.type === "message") {
      for (const c of item.content ?? []) {
        if (c.type === "output_text" && c.text) text.push(c.text);
        for (const a of c.annotations ?? []) if (a.type === "url_citation" && a.url) citations.push({ url: a.url, title: a.title });
      }
    }
  }
  return { engine: "chatgpt", questionId: question.id, run, text: text.join("\n"), citations, searchQueries: [...new Set(searchQueries)] };
};
