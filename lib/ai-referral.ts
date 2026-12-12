/**
 * Detects visits sent by AI assistants, so AI search can be measured as its
 * own channel (GA4 event `ai_referral`, and `aiSource` on every lead).
 * ChatGPT and Perplexity also tag links with utm_source, which survives when
 * the browser strips the referrer.
 */
const AI_SOURCES: { name: string; hosts: string[]; utm?: string[] }[] = [
  { name: "ChatGPT", hosts: ["chatgpt.com", "chat.openai.com"], utm: ["chatgpt.com", "chatgpt", "openai"] },
  { name: "Perplexity", hosts: ["perplexity.ai"], utm: ["perplexity", "perplexity.ai"] },
  { name: "Claude", hosts: ["claude.ai"], utm: ["claude", "claude.ai"] },
  { name: "Gemini", hosts: ["gemini.google.com", "bard.google.com"], utm: ["gemini"] },
  { name: "Copilot", hosts: ["copilot.microsoft.com", "copilot.cloud.microsoft"], utm: ["copilot"] },
  { name: "Meta AI", hosts: ["meta.ai"] },
  { name: "Grok", hosts: ["grok.com"], utm: ["grok"] },
  { name: "DeepSeek", hosts: ["chat.deepseek.com"] },
  { name: "You.com", hosts: ["you.com"] },
];

export function detectAiSource(referrer: string | undefined, utmSource: string | null | undefined): string | null {
  const utm = utmSource?.trim().toLowerCase();
  if (utm) {
    const hit = AI_SOURCES.find((s) => s.utm?.includes(utm));
    if (hit) return hit.name;
  }
  if (!referrer) return null;
  let host: string;
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return null;
  }
  const hit = AI_SOURCES.find((s) => s.hosts.some((h) => host === h || host.endsWith(`.${h}`)));
  return hit?.name ?? null;
}

export const AI_SOURCE_KEY = "aiseo-ai-source";
