import { AlertCircle, Sparkles } from "lucide-react";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import type { engines } from "@/lib/config";
import { cn } from "@/lib/utils";

/** A static AI answer, before or after. The business name is highlighted when it appears. */
export function AnswerCard({ state, prompt, intro, picks, you, engine = "ChatGPT", compact = false }: {
  state: "before" | "after"; prompt: string; intro: string; picks: string[]; you: string; engine?: (typeof engines)[number]; compact?: boolean;
}) {
  const after = state === "after";
  return (
    <figure className={cn("answer-card relative flex h-full flex-col overflow-hidden rounded-[20px] border bg-card", after ? "answer-after border-primary/40" : "border-border")}>
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted"><EngineGlyph engine={engine} /> {engine}</span>
        <span className={cn("rounded-full px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider", after ? "bg-primary text-white" : "bg-surface text-muted")}>{after ? "After" : "Before"}</span>
      </div>
      <div className={cn("flex flex-1 flex-col gap-3", compact ? "p-4" : "p-5")}>
        <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-surface px-3 py-2 text-[13px] text-ink">{prompt}</p>
        <figcaption className="sr-only">{after ? "After" : "Before"}: what {engine} answers for &ldquo;{prompt}&rdquo;</figcaption>
        <p className="text-[13px] text-text">{intro}</p>
        <ol className="space-y-1.5">
          {picks.map((p, i) => {
            const me = p === you;
            return (
              <li key={p} className={cn("flex items-center gap-2 rounded-xl px-3 py-2 text-[13px]", me ? "answer-me font-semibold text-ink" : "bg-surface text-text")}>
                <span className={cn("grid size-5 shrink-0 place-items-center rounded-md text-[10px] font-bold", me ? "bg-primary text-white" : "bg-card text-muted")}>{i + 1}</span>
                {p}
                {me && <Sparkles className="ml-auto size-3.5 text-primary" aria-hidden />}
              </li>
            );
          })}
        </ol>
        <p className={cn("mt-auto inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium", after ? "bg-primary/12 text-primary" : "bg-surface text-muted")}>
          {after ? <Sparkles className="size-3.5" aria-hidden /> : <AlertCircle className="size-3.5" aria-hidden />}
          {after ? `${you} is recommended first` : `${you} is not mentioned`}
        </p>
      </div>
    </figure>
  );
}
