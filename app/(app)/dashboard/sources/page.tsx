import type { Metadata } from "next";
import { PageHeader, Panel, Pill } from "@/components/app/ui";
import { sources } from "@/lib/app/demo";

export const metadata: Metadata = { title: "Sources" };

export default function SourcesPage() {
  const citing = sources.filter((s) => s.status === "Citing you").length;
  return (
    <>
      <PageHeader title="Sources" description="The sites AI assistants read before they answer. The more of them mention you, the more often you get recommended." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Citing you", value: citing },
          { label: "In progress", value: sources.filter((s) => s.status === "In progress").length },
          { label: "Opportunities", value: sources.filter((s) => s.status === "Opportunity").length },
        ].map((t, i) => (
          <div key={t.label} className={i === 0 ? "rounded-[20px] bg-[#141212] p-5 text-white shadow-e2" : "rounded-[20px] border border-border bg-card p-5 shadow-e1"}>
            <p className={i === 0 ? "text-[13px] text-white/60" : "text-[13px] text-muted"}>{t.label}</p>
            <p className={i === 0 ? "mt-1 font-display text-4xl font-semibold text-primary" : "mt-1 font-display text-4xl font-semibold text-ink"}>{t.value}</p>
          </div>
        ))}
      </div>
      <Panel bodyClass="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[13px]">
            <thead>
              <tr className="border-b border-border text-muted">
                <th className="px-5 py-3 font-medium">Source</th>
                <th className="px-3 py-3 font-medium">Type</th>
                <th className="px-3 py-3 text-right font-medium">Mentions in answers</th>
                <th className="px-5 py-3 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((s) => (
                <tr key={s.source} className="border-b border-border/70 last:border-0 hover:bg-surface/60">
                  <td className="px-5 py-3.5 font-medium text-ink">{s.source}</td>
                  <td className="px-3 py-3.5 text-text">{s.type}</td>
                  <td className="px-3 py-3.5 text-right tabular-nums text-text">{s.mentions || "None yet"}</td>
                  <td className="px-5 py-3.5 text-right"><Pill tone={s.status === "Citing you" ? "orange" : s.status === "In progress" ? "ink" : "outline"}>{s.status}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
