import { Bot, Sparkles, Search, MessageSquare, Compass, Layers } from "lucide-react";
import type { Engine } from "@/lib/config";

/** Generic, original glyphs. Never official logos. */
const MAP: Record<Engine, { Icon: typeof Bot; color: string }> = {
  ChatGPT: { Icon: MessageSquare, color: "var(--accent-green)" },
  Gemini: { Icon: Sparkles, color: "var(--primary)" },
  Perplexity: { Icon: Compass, color: "#0f9d9a" },
  Claude: { Icon: Bot, color: "#d97757" },
  Copilot: { Icon: Layers, color: "var(--violet)" },
  "AI Overviews": { Icon: Search, color: "var(--accent-red)" },
};

export function EngineGlyph({ engine, className }: { engine: Engine; className?: string }) {
  const { Icon, color } = MAP[engine];
  return <Icon aria-hidden className={className ?? "size-3.5"} style={{ color }} strokeWidth={1.75} />;
}
