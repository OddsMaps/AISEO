import type Anthropic from "@anthropic-ai/sdk";
import { anthropic } from "../claude";
import type { Citation, EngineAnswer } from "../types";
import { type Ask, BUYER_SYSTEM } from "./shared";

/** Claude with live web search. Logs every search it runs before answering (step 5). */
const MODEL = process.env.AEO_CLAUDE_ENGINE_MODEL ?? "claude-opus-5-5";

export const askClaude: Ask = async (question, run) => {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: question.text }];
  const searchQueries: string[] = [];
  const citations: Citation[] = [];
  const text: string[] = [];
  let res: Anthropic.Message | null = null;

  for (let i = 0; i < 4; i++) {
    res = await anthropic().messages.create({
      model: MODEL,
      max_tokens: 16000,
      system: BUYER_SYSTEM,
      tools: [{ type: "web_search_20260318", name: "web_search", max_uses: 5 }],
      messages,
    });
    for (const block of res.content) {
      if (block.type === "server_tool_use" && block.name === "web_search") {
        const q = (block.input as { query?: unknown })?.query;
        if (typeof q === "string") searchQueries.push(q);
      } else if (block.type === "web_search_tool_result" && Array.isArray(block.content)) {
        for (const r of block.content) if (r.type === "web_search_result") citations.push({ url: r.url, title: r.title });
      } else if (block.type === "text") {
        text.push(block.text);
        for (const c of block.citations ?? []) {
          if (c.type === "web_search_result_location") citations.push({ url: c.url, title: c.title ?? undefined });
        }
      }
    }
    if (res.stop_reason !== "pause_turn") break;
    messages.push({ role: "assistant", content: res.content });
  }

  if (res?.stop_reason === "refusal") return { engine: "claude", questionId: question.id, run, text: "", citations: [], searchQueries, error: "refusal" };
  return { engine: "claude", questionId: question.id, run, text: text.join(""), citations, searchQueries } satisfies EngineAnswer;
};
