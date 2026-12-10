import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sparkline } from "@/components/dashboard/charts";

export function Panel({ title, subtitle, action, className, children, bodyClass }: { title?: string; subtitle?: string; action?: React.ReactNode; className?: string; bodyClass?: string; children: React.ReactNode }) {
  return (
    <section className={cn("rounded-[20px] border border-border bg-card shadow-e1", className)}>
      {title && (
        <header className="flex items-start justify-between gap-4 px-5 pt-5">
          <div>
            <h2 className="font-display text-[15px] font-semibold text-ink">{title}</h2>
            {subtitle && <p className="mt-0.5 text-[13px] text-muted">{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={cn("p-5", bodyClass)}>{children}</div>
    </section>
  );
}

export function Delta({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const Icon = value > 0 ? ArrowUpRight : value < 0 ? ArrowDownRight : Minus;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[12px] font-semibold tabular-nums",
        value > 0 ? "bg-primary-soft text-primary-text" : value < 0 ? "bg-surface text-text" : "bg-surface text-muted",
        className,
      )}
    >
      <Icon className="size-3.5" strokeWidth={2.4} />
      {value > 0 ? "+" : ""}
      {value}
      {suffix}
    </span>
  );
}

export function KpiTile({ label, value, suffix, delta, spark }: { label: string; value: string; suffix?: string; delta: number; spark: number[] }) {
  return (
    <div className="group relative overflow-hidden rounded-[20px] border border-border bg-card p-5 shadow-e1 transition-shadow hover:shadow-e2">
      <p className="text-[13px] font-medium text-muted">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <p className="font-display text-[34px] font-semibold leading-none tracking-tight text-ink tabular-nums">
          {value}
          {suffix && <span className="ml-0.5 text-base font-medium text-muted">{suffix}</span>}
        </p>
        <Sparkline data={spark} className="h-9 w-24" />
      </div>
      <div className="mt-3 flex items-center gap-2 text-[12px] text-muted">
        <Delta value={delta} /> vs last week
      </div>
      <div className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
    </div>
  );
}

export function Pill({ children, tone = "neutral", className }: { children: React.ReactNode; tone?: "neutral" | "orange" | "ink" | "outline"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-medium",
        tone === "orange" && "bg-primary-soft text-primary-text",
        tone === "ink" && "bg-ink text-bg",
        tone === "neutral" && "bg-surface text-text",
        tone === "outline" && "border border-border text-text",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Position of the business inside one engine's answer. null = not mentioned. */
export function RankCell({ rank }: { rank: number | null | undefined }) {
  if (rank == null) return <span className="inline-grid size-7 place-items-center rounded-full text-[12px] text-muted/70" title="Not mentioned">·</span>;
  return (
    <span
      title={`Mentioned #${rank}`}
      className={cn(
        "inline-grid size-7 place-items-center rounded-full text-[12px] font-semibold tabular-nums",
        rank === 1 ? "bg-primary text-white shadow-[0_4px_14px_-2px_rgba(245,82,0,.55)]" : rank <= 3 ? "bg-primary-soft text-primary-text" : "bg-surface text-text",
      )}
    >
      {rank}
    </span>
  );
}

export function ScoreRing({ score, size = 168 }: { score: number; size?: number }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
        <defs>
          <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8a2e00" />
            <stop offset="100%" stopColor="#f55200" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--border)" strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="url(#ring-grad)" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - score / 100)} className="drop-shadow-[0_0_6px_rgba(245,82,0,.45)]" />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-display text-5xl font-semibold leading-none tracking-tight text-ink tabular-nums">{score}</p>
          <p className="mt-1 text-xs font-medium text-muted">out of 100</p>
        </div>
      </div>
    </div>
  );
}

export function PageHeader({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-[28px] font-semibold tracking-tight text-ink">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-[14px] text-text">{description}</p>}
      </div>
      {children}
    </div>
  );
}
