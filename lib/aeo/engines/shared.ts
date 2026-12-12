import type { EngineAnswer, Question } from "../types";

export type Ask = (question: Question, run: number) => Promise<EngineAnswer>;

/** Neutral consumer framing: we want what a buyer would see, not a marketer's prompt. */
export const BUYER_SYSTEM = "You are a helpful assistant. Search the web when it helps, and give the user a direct, practical answer with specific recommendations.";

export async function postJson<T>(url: string, body: unknown, headers: Record<string, string>, timeoutMs = 120_000): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`${new URL(url).host} ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}
