import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import { PageHeader, Panel, Pill } from "@/components/app/ui";
import { reports } from "@/lib/app/demo";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  return (
    <>
      <PageHeader title="Reports" description="Your monthly visibility reports, ready to share with your team." />
      <Panel bodyClass="p-2">
        <ul className="divide-y divide-border">
          {reports.map((r) => (
            <li key={r.title} className="flex flex-wrap items-center gap-4 rounded-2xl px-4 py-4 hover:bg-surface/60">
              <span className="grid size-11 place-items-center rounded-xl bg-primary-soft text-primary"><FileText className="size-5" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-ink">{r.title}</p>
                <p className="text-[13px] text-muted">{r.period}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-xl font-semibold text-ink tabular-nums">{r.score}</p>
                <p className="text-[11px] text-muted">score</p>
              </div>
              <Pill tone={r.status === "Ready" ? "orange" : "neutral"}>{r.status}</Pill>
              <button type="button" disabled={r.status !== "Ready"} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-[13px] font-medium text-ink hover:border-primary/40 disabled:opacity-40">
                <Download className="size-4" /> PDF
              </button>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
