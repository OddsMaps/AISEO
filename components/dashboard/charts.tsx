// Lightweight SVG charts (no chart library: keeps the bundle lean for Core Web Vitals).
import { cn } from "@/lib/utils";

export function LineChart({ series, labels, height = 220, label = "Share of AI voice over time: you rise from 12% to 44% while competitors decline" }: { series: { name: string; color: string; data: number[] }[]; labels: string[]; height?: number; label?: string }) {
  const w = 560;
  const h = height;
  const pad = { l: 28, r: 18, t: 10, b: 24 };
  const max = 50;
  const x = (i: number) => pad.l + (i / (labels.length - 1)) * (w - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - v / max) * (h - pad.t - pad.b);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label={label}>
      {[0, 10, 20, 30, 40, 50].map((g) => (
        <g key={g}>
          <line x1={pad.l} x2={w - pad.r} y1={y(g)} y2={y(g)} stroke="var(--border)" strokeDasharray={g ? "3 4" : undefined} />
          <text x={pad.l - 6} y={y(g) + 4} textAnchor="end" fontSize="10" fill="var(--muted)">{g}</text>
        </g>
      ))}
      {labels.map((l, i) => (
        <text key={l} x={x(i)} y={h - 6} textAnchor="middle" fontSize="10" fill="var(--muted)">{l}</text>
      ))}
      {series.map((s, si) => {
        const d = s.data.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
        return (
          <g key={s.name}>
            {si === 0 && <path d={`${d} L${x(s.data.length - 1)},${y(0)} L${x(0)},${y(0)} Z`} fill={s.color} opacity=".08" />}
            <path d={d} fill="none" stroke={s.color} strokeWidth={si === 0 ? 3 : 2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="chart-draw" />
          </g>
        );
      })}
      <circle cx={x(labels.length - 1)} cy={y(series[0].data.at(-1)!)} r="5" fill="var(--primary)" stroke="var(--card)" strokeWidth="2" />
    </svg>
  );
}

export function Sparkline({ data, color = "var(--primary)", className }: { data: number[]; color?: string; className?: string }) {
  const w = 100;
  const h = 28;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const d = data.map((v, i) => `${i ? "L" : "M"}${(i / (data.length - 1)) * w},${h - ((v - min) / (max - min || 1)) * (h - 4) - 2}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={cn("h-7 w-24", className)} aria-hidden preserveAspectRatio="none">
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
