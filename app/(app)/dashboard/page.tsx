import type { Metadata } from "next";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { LineChart } from "@/components/dashboard/charts";
import { AreaChart } from "@/components/app/area-chart";
import { AppLink } from "@/components/app/app-link";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import { Delta, KpiTile, PageHeader, Panel, Pill, RankCell, ScoreRing } from "@/components/app/ui";
import { actions, engineScores, kpis, prompts, shareOfVoice, visibilityHistory, weeks, workspace } from "@/lib/app/demo";

export const metadata: Metadata = { title: "Overview" };

export default function OverviewPage() {
  const score = visibilityHistory.at(-1)!;
  const climb = score - visibilityHistory[0];
  return (
    <>
      <PageHeader title={`Good to see you, ${workspace.business}`} description="Here is how often AI assistants recommend you, and what moved this week.">
        <Pill tone="outline">Last 9 weeks</Pill>
      </PageHeader>

      {/* Hero band: score + trend */}
      <section className="forest relative mb-6 overflow-hidden rounded-[24px] bg-[#141212] p-6 shadow-e3 sm:p-8">
        <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-primary/30 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 right-10 size-96 rounded-full bg-[#8a2e00]/40 blur-[110px]" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[auto_1fr]">
          <div className="flex items-center gap-6">
            <ScoreRing score={score} />
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-primary-text">AI visibility score</p>
              <p className="mt-2 max-w-[15rem] font-display text-2xl font-semibold leading-tight text-ink">Up {climb} points since your baseline audit</p>
              <div className="mt-3 flex items-center gap-2 text-sm text-text"><Delta value={5} /> this week</div>
            </div>
          </div>
          <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-3">
            <AreaChart data={visibilityHistory} labels={weeks} label={`AI visibility score rose from ${visibilityHistory[0]} to ${score} over nine weeks`} />
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => <KpiTile key={k.label} {...k} />)}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="Share of AI voice" subtitle="How often each business is recommended across all tracked prompts">
          <LineChart series={shareOfVoice} labels={weeks} label="Share of AI voice: you rise from 12% to 34% while competitors decline" />
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {shareOfVoice.map((s) => (
              <li key={s.name} className="flex items-center gap-2 text-[13px] text-text">
                <span className="size-2.5 rounded-full" style={{ background: s.color }} />
                {s.name}
                <span className="font-semibold text-ink tabular-nums">{s.data.at(-1)}%</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="By AI engine" subtitle="Visibility score in each assistant">
          <ul className="space-y-4">
            {engineScores.map((e) => (
              <li key={e.engine}>
                <div className="mb-1.5 flex items-center gap-2 text-[13px]">
                  <span className="grid size-6 place-items-center rounded-md border border-border bg-card"><EngineGlyph engine={e.engine} /></span>
                  <span className="font-medium text-ink">{e.engine}</span>
                  <span className="ml-auto font-semibold text-ink tabular-nums">{e.score}</span>
                  <Delta value={e.delta} />
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-surface">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#8a2e00] to-primary" style={{ width: `${e.score}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel
          title="Top prompts"
          subtitle="Your position in each assistant's answer"
          action={<AppLink href="/prompts" className="inline-flex items-center gap-1 text-[13px] font-medium text-primary-text hover:underline">All prompts <ArrowRight className="size-3.5" /></AppLink>}
          bodyClass="px-0 pb-2"
        >
          <PromptMiniTable />
        </Panel>

        <Panel
          title="Action plan"
          subtitle="What we are working on next"
          action={<AppLink href="/actions" className="inline-flex items-center gap-1 text-[13px] font-medium text-primary-text hover:underline">View plan <ArrowRight className="size-3.5" /></AppLink>}
        >
          <ul className="space-y-3">
            {actions.map((a) => (
              <li key={a.title} className="flex items-start gap-3">
                <span className={a.done ? "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white" : "mt-0.5 size-5 shrink-0 rounded-full border-2 border-border"}>
                  {a.done && <Check className="size-3" strokeWidth={3} />}
                </span>
                <div className="min-w-0">
                  <p className={a.done ? "text-[14px] text-muted line-through" : "text-[14px] font-medium text-ink"}>{a.title}</p>
                  <p className="text-[12px] text-muted">{a.area} · {a.impact} impact</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-primary-soft p-4">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
            <p className="text-[13px] text-text"><span className="font-semibold text-ink">Biggest opportunity:</span> whitening prompts. Competitors win 4 of 5 answers there today.</p>
          </div>
        </Panel>
      </div>
    </>
  );
}

const cols = ["ChatGPT", "Gemini", "Perplexity", "Claude", "Copilot", "AI Overviews"] as const;

function PromptMiniTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-[13px]">
        <thead>
          <tr className="border-b border-border text-muted">
            <th className="px-5 py-2.5 font-medium">Prompt</th>
            {cols.map((c) => (
              <th key={c} className="px-1 py-2.5 text-center font-medium" title={c}>
                <span className="inline-grid size-7 place-items-center"><EngineGlyph engine={c} className="size-4" /></span>
                <span className="sr-only">{c}</span>
              </th>
            ))}
            <th className="px-5 py-2.5 text-right font-medium">Change</th>
          </tr>
        </thead>
        <tbody>
          {prompts.slice(0, 5).map((p) => (
            <tr key={p.prompt} className="border-b border-border/70 last:border-0 hover:bg-surface/60">
              <td className="px-5 py-3 font-medium text-ink">{p.prompt}</td>
              {cols.map((c) => <td key={c} className="px-1 py-3 text-center"><RankCell rank={p.ranks[c]} /></td>)}
              <td className="px-5 py-3 text-right"><Delta value={p.change} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
