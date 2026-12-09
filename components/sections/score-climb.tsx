import { engines } from "@/lib/config";
import { CountUp } from "@/components/motion/count-up";
import { EngineGlyph } from "@/components/hero/engine-glyph";


/** The score climbing from before to after, drawn as one confident line. */
export function ScoreClimb({ series, from, to, timeframe, engineCount = 6, id = "climb" }: { series: number[]; from: number; to: number; timeframe: string; engineCount?: number; id?: string }) {
  const MONTHS = series.map((_, i) => (i === 0 ? "Month 1" : i === series.length - 1 ? `Month ${series.length}` : String(i + 1)));
  const w = 560, h = 150, pad = 14;
  const pts = series.map((v, i) => [pad + (i / (series.length - 1)) * (w - pad * 2), h - ((v - 12) / 66) * h] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [x0, y0] = pts[0];
  const [x1, y1] = pts.at(-1)!;
  return (
    <div className="bx-inset relative overflow-hidden p-4 sm:p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">AI visibility score</p>
          <p className="mt-1 flex items-baseline gap-2 font-display text-ink">
            <span className="text-lg font-semibold text-muted line-through decoration-1">{from}</span>
            <span className="text-[44px] font-bold leading-none tabular"><CountUp to={to} duration={1.8} /></span>
            <span className="text-sm font-semibold text-primary">in {timeframe}</span>
          </p>
        </div>
        <span className="bx-chip">+{to - from} pts</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h + 24}`} className="mt-4 h-auto w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={`${id}-area`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#F55200" stopOpacity="0.28" />
            <stop offset="1" stopColor="#F55200" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-line`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#8A2E00" />
            <stop offset="1" stopColor="#F55200" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} className="bx-gridline" />)}
        <path d={`${line} L${x1} ${h} L${x0} ${h} Z`} fill={`url(#${id}-area)`} className="bx-area" />
        <path d={line} pathLength={1} className="chart-draw" fill="none" stroke={`url(#${id}-line)`} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={x0} cy={y0} r="5" fill="#fff" stroke="#b9b5ae" strokeWidth="2.5" />
        <circle cx={x1} cy={y1} r="14" className="climb-halo" />
        <circle cx={x1} cy={y1} r="6" className="bx-dot" />
        {MONTHS.map((m, i) => (
          <text key={i} x={pts[i][0]} y={h + 20} textAnchor={i === 0 ? "start" : i === MONTHS.length - 1 ? "end" : "middle"} className="bx-axis">{m}</text>
        ))}
      </svg>
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
        <span className="mb-0.5 w-full text-[11px] text-muted">Now recommended on</span>
        {engines.slice(0, engineCount).map((e, i) => (
          <span key={e} className="climb-engine inline-flex items-center gap-1 rounded-full border border-border bg-card px-1.5 py-0.5 text-[10.5px] text-ink" style={{ "--i": i } as React.CSSProperties}>
            <EngineGlyph engine={e} /> {e}
          </span>
        ))}
      </div>
    </div>
  );
}

