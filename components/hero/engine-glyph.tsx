import { Bot, Sparkles, Search, MessageSquare, Compass, Layers } from "lucide-react";
import type { Engine } from "@/lib/config";

/** Generic, original glyphs. Never official logos. */
const MAP: Record<Engine, { Icon: typeof Bot; color: string }> = {
  ChatGPT: { Icon: MessageSquare, color: "var(--accent-green)" },
  Gemini: { Icon: Sparkles, color: "var(--primary)" },
  Perplexity: { Icon: Compass, color: "var(--accent-green-text)" },
  Claude: { Icon: Bot, color: "var(--accent-red)" },
  Copilot: { Icon: Layers, color: "var(--violet)" },
  "AI Overviews": { Icon: Search, color: "var(--accent-red)" },
};

export function EngineGlyph({ engine, className }: { engine: Engine; className?: string }) {
  const { Icon, color } = MAP[engine];
  return <Icon aria-hidden className={className ?? "size-3.5"} style={{ color }} strokeWidth={1.75} />;
}
