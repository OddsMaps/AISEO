import type { Metadata } from "next";
import { SiteFavicon } from "@/components/app/site-favicon";
import { Delta, PageHeader, Panel, Pill } from "@/components/app/ui";
import { competitors } from "@/lib/app/demo";

export const metadata: Metadata = { title: "Competitors" };

export default function CompetitorsPage() {
  const top = Math.max(...competitors.map((c) => c.share));
  return (
    <>
      <PageHeader title="Competitors" description="Who AI assistants recommend instead of you, and how that is changing." />
      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <Panel title="Share of AI voice" subtitle="Across all tracked prompts this week">
          <ul className="space-y-5">
            {competitors.map((c) => (
              <li key={c.name}>
                <div className="mb-2 flex items-center gap-2.5 text-[14px]">
                  <SiteFavicon domain={c.domain} className="size-6 rounded-md border border-border bg-white p-0.5" />
                  <span className={c.you ? "font-semibold text-ink" : "font-medium text-text"}>{c.name}</span>
                  {c.you && <Pill tone="orange">You</Pill>}
                  <span className="ml-auto font-display text-lg font-semibold text-ink tabular-nums">{c.share}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-surface">
                  <div className={c.you ? "h-full rounded-full bg-gradient-to-r from-[#8a2e00] to-primary shadow-[0_0_14px_rgba(245,82,0,.5)]" : "h-full rounded-full bg-muted/40"} style={{ width: `${(c.share / top) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Head to head" bodyClass="p-0 pt-3">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-border text-muted">
                  <th className="px-5 py-2.5 font-medium">Business</th>
                  <th className="px-3 py-2.5 text-right font-medium">Voice</th>
                  <th className="px-3 py-2.5 text-right font-medium">Prompts won</th>
                  <th className="px-5 py-2.5 text-right font-medium">Change</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map((c) => (
                  <tr key={c.name} className={c.you ? "border-b border-border/70 bg-primary-soft/50" : "border-b border-border/70 last:border-0"}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <SiteFavicon domain={c.domain} className="size-6 rounded-md border border-border bg-white p-0.5" />
                        <div>
                          <p className="font-medium text-ink">{c.name}</p>
                          <p className="text-[12px] text-muted">{c.domain}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-right font-semibold text-ink tabular-nums">{c.share}%</td>
                    <td className="px-3 py-3.5 text-right tabular-nums text-text">{c.prompts}</td>
                    <td className="px-5 py-3.5 text-right"><Delta value={c.change} suffix=" pts" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </>
  );
}
