import { CheckCircle2 } from "lucide-react";
import { engines } from "@/lib/config";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import { LineChart } from "@/components/dashboard/charts";
import { months, shareOfVoice } from "@/lib/content/dashboard";

/** Product visual for feature heroes: a mini dashboard card. */
export function FeatureVisual() {
  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-[24px] border border-border bg-card text-left shadow-e3" data-reveal>
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
        <span className="size-3 rounded-full bg-red/60" /><span className="size-3 rounded-full bg-yellow/60" /><span className="size-3 rounded-full bg-green/60" />
      </div>
      <div className="grid gap-4 p-5 md:grid-cols-[1fr_220px]">
        <LineChart series={shareOfVoice} labels={months} height={200} />
        <ul className="space-y-2">
          {engines.map((e, i) => (
            <li key={e} className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm text-text">
              <EngineGlyph engine={e} /> {e}
              {i < 5 ? <CheckCircle2 className="ml-auto size-4 text-green-text" /> : <span className="ml-auto text-xs text-muted">soon</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
