import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader, Panel, Pill } from "@/components/app/ui";
import { actions } from "@/lib/app/demo";

export const metadata: Metadata = { title: "Action plan" };

export default function ActionsPage() {
  const done = actions.filter((a) => a.done).length;
  const pct = Math.round((done / actions.length) * 100);
  return (
    <>
      <PageHeader title="Action plan" description="Every change we are making to get you recommended more often, ranked by impact." />
      <Panel className="mb-6">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-medium text-ink">{done} of {actions.length} done this month</span>
          <span className="font-semibold text-primary-text tabular-nums">{pct}%</span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface">
          <div className="h-full rounded-full bg-gradient-to-r from-[#8a2e00] to-primary" style={{ width: `${pct}%` }} />
        </div>
      </Panel>
      <div className="grid gap-6 lg:grid-cols-2">
        {[{ title: "Up next", items: actions.filter((a) => !a.done) }, { title: "Done", items: actions.filter((a) => a.done) }].map((col) => (
          <Panel key={col.title} title={col.title} subtitle={`${col.items.length} items`}>
            <ul className="space-y-3">
              {col.items.map((a) => (
                <li key={a.title} className="flex items-start gap-3 rounded-2xl border border-border p-4 transition-shadow hover:shadow-e2">
                  <span className={a.done ? "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white" : "mt-0.5 size-5 shrink-0 rounded-full border-2 border-border"}>
                    {a.done && <Check className="size-3" strokeWidth={3} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={a.done ? "text-[14px] text-muted line-through" : "text-[14px] font-medium text-ink"}>{a.title}</p>
                    <div className="mt-2 flex gap-2"><Pill tone="outline">{a.area}</Pill><Pill tone={a.impact === "High" ? "orange" : "neutral"}>{a.impact} impact</Pill></div>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </>
  );
}
