import type { Metadata } from "next";
import { ChevronDown, Plus } from "lucide-react";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import { Delta, PageHeader, Panel, Pill, RankCell } from "@/components/app/ui";
import { prompts } from "@/lib/app/demo";

export const metadata: Metadata = { title: "Prompts" };

const cols = ["ChatGPT", "Gemini", "Perplexity", "Claude", "Copilot", "AI Overviews"] as const;

export default function PromptsPage() {
  const won = prompts.filter((p) => Object.values(p.ranks).some((r) => r === 1)).length;
  return (
    <>
      <PageHeader title="Prompts" description="The real questions buyers ask AI assistants, and where you show up in each answer. Open a row to read the answer.">
        <button type="button" className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-white shadow-e1 hover:bg-primary-hover">
          <Plus className="size-4" /> Track a prompt
        </button>
      </PageHeader>

      <div className="mb-4 flex flex-wrap gap-2">
        <Pill tone="ink">All {prompts.length}</Pill>
        <Pill tone="orange">Ranked #1 somewhere: {won}</Pill>
        <Pill tone="outline">High intent: {prompts.filter((p) => p.intent === "High").length}</Pill>
      </div>

      <Panel bodyClass="p-0">
        <div className="overflow-x-auto">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-[minmax(220px,1fr)_repeat(6,44px)_90px_70px] items-center gap-1 border-b border-border px-5 py-3 text-[12px] font-medium text-muted">
              <span>Prompt</span>
              {cols.map((c) => <span key={c} className="grid place-items-center" title={c}><EngineGlyph engine={c} className="size-4" /><span className="sr-only">{c}</span></span>)}
              <span className="text-center">Intent</span>
              <span className="text-right">Change</span>
            </div>
            {prompts.map((p) => (
              <details key={p.prompt} className="group border-b border-border/70 last:border-0 open:bg-surface/50">
                <summary className="grid cursor-pointer list-none grid-cols-[minmax(220px,1fr)_repeat(6,44px)_90px_70px] items-center gap-1 px-5 py-3 text-[13px] hover:bg-surface/60 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-2 font-medium text-ink">
                    <ChevronDown className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
                    <span>
                      {p.prompt}
                      <span className="block text-[12px] font-normal text-muted">{p.topic}</span>
                    </span>
                  </span>
                  {cols.map((c) => <span key={c} className="grid place-items-center"><RankCell rank={p.ranks[c]} /></span>)}
                  <span className="text-center"><Pill tone={p.intent === "High" ? "orange" : "neutral"}>{p.intent}</Pill></span>
                  <span className="text-right"><Delta value={p.change} /></span>
                </summary>
                <div className="px-5 pb-5 pl-11">
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <p className="mb-2 flex items-center gap-2 text-[12px] font-medium text-muted"><EngineGlyph engine="ChatGPT" /> ChatGPT answer</p>
                    <p className="text-[14px] leading-relaxed text-text">{p.answer}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </Panel>
      <p className="mt-3 text-[12px] text-muted">Numbers show your position in the answer. A dot means you were not mentioned.</p>
    </>
  );
}
