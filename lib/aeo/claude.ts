import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import type { z } from "zod";

/**
 * One Claude client for the engine's own reasoning (writing questions,
 * judging answers, matching pages). Reads ANTHROPIC_API_KEY.
 * Override the model with AEO_ANALYST_MODEL.
 */
export const ANALYST_MODEL = process.env.AEO_ANALYST_MODEL ?? "claude-opus-5-5";

let client: Anthropic | null = null;
export const anthropic = () => (client ??= new Anthropic());

export async function structured<S extends z.ZodType>(
  schema: S,
  system: string,
  prompt: string,
  effort: "low" | "medium" | "high" = "medium",
): Promise<z.infer<S>> {
  const res = await anthropic().messages.parse({
    model: ANALYST_MODEL,
    max_tokens: 16000,
    system,
    output_config: { effort, format: zodOutputFormat(schema) },
    messages: [{ role: "user", content: prompt }],
  });
  if (res.stop_reason === "refusal") throw new Error(`Analyst declined: ${res.stop_details?.explanation ?? "refusal"}`);
  if (!res.parsed_output) throw new Error(`Analyst returned no parsable output (stop_reason ${res.stop_reason})`);
  return res.parsed_output;
}
