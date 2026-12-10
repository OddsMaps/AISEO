/** Score trend with a soft orange area and an end marker. Pure SVG. */
export function AreaChart({ data, labels, height = 240, label }: { data: number[]; labels: string[]; height?: number; label: string }) {
  const w = 640;
  const h = height;
  const pad = { l: 30, r: 14, t: 16, b: 26 };
  const max = 100;
  const x = (i: number) => pad.l + (i / (data.length - 1)) * (w - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - v / max) * (h - pad.t - pad.b);
  // Smooth path (Catmull-Rom to Bezier)
  const pts = data.map((v, i) => [x(i), y(v)] as const);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  const last = pts.at(-1)!;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label={label}>
      <defs>
        <linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f55200" stopOpacity=".28" />
          <stop offset="100%" stopColor="#f55200" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="area-stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a2e00" />
          <stop offset="100%" stopColor="#f55200" />
        </linearGradient>
      </defs>
      {[0, 25, 50, 75, 100].map((g) => (
        <g key={g}>
          <line x1={pad.l} x2={w - pad.r} y1={y(g)} y2={y(g)} stroke="var(--border)" strokeDasharray={g ? "3 5" : undefined} />
          <text x={pad.l - 8} y={y(g) + 4} textAnchor="end" fontSize="10" fill="var(--muted)">{g}</text>
        </g>
      ))}
      {labels.map((l, i) => (i % 2 === 0 || i === labels.length - 1 ? <text key={l} x={x(i)} y={h - 6} textAnchor="middle" fontSize="10" fill="var(--muted)">{l}</text> : null))}
      <path d={`${d} L${last[0]},${y(0)} L${pts[0][0]},${y(0)} Z`} fill="url(#area-fill)" />
      <path d={d} fill="none" stroke="url(#area-stroke)" strokeWidth="3" strokeLinecap="round" pathLength={1} className="chart-draw" />
      <line x1={last[0]} x2={last[0]} y1={last[1]} y2={y(0)} stroke="#f55200" strokeOpacity=".35" strokeDasharray="2 4" />
      <circle cx={last[0]} cy={last[1]} r="10" fill="#f55200" opacity=".18" />
      <circle cx={last[0]} cy={last[1]} r="5" fill="#f55200" stroke="var(--card)" strokeWidth="2" />
    </svg>
  );
}
