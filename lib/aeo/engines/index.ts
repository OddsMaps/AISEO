import type { EngineId } from "../types";
import { askChatGPT } from "./chatgpt";
import { askClaude } from "./claude";
import { askGemini } from "./gemini";
import { askPerplexity } from "./perplexity";
import type { Ask } from "./shared";

export const ENGINES: Record<EngineId, { ask: Ask; key: string; label: string }> = {
  chatgpt: { ask: askChatGPT, key: "OPENAI_API_KEY", label: "ChatGPT" },
  claude: { ask: askClaude, key: "ANTHROPIC_API_KEY", label: "Claude" },
  gemini: { ask: askGemini, key: "GEMINI_API_KEY", label: "Gemini" },
  perplexity: { ask: askPerplexity, key: "PERPLEXITY_API_KEY", label: "Perplexity" },
};

/** Engines whose API key is set. */
export const availableEngines = (): EngineId[] => (Object.keys(ENGINES) as EngineId[]).filter((id) => !!process.env[ENGINES[id].key]);
