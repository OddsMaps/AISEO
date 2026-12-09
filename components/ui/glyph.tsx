import { cn } from "@/lib/utils";

export type GlyphKind =
  | "radar" | "bars" | "type" | "stars" | "pin" | "chart"
  | "grid" | "sparkle" | "road" | "pages" | "book" | "trophy" | "scan";

/**
 * ROAR's own animated product glyphs: a molten-orange glass tile with a tiny
 * living illustration inside (radar sweep, racing bars, typing lines...).
 * Pure SVG + CSS, decorative. Motion idles softly and speeds up on hover of
 * any ancestor with the `group` class. Reduced motion freezes it.
 */
export function Glyph({ kind, size = 44, className }: { kind: GlyphKind; size?: number; className?: string }) {
  return (
    <span aria-hidden className={cn("glyph", className)} style={{ width: size, height: size, borderRadius: Math.round(size * 0.3) }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: size * 0.56, height: size * 0.56 }}>
        {ART[kind]}
      </svg>
    </span>
  );
}

const ART: Record<GlyphKind, React.ReactNode> = {
  radar: (
    <>
      <circle cx="12" cy="12" r="9" opacity=".45" />
      <circle cx="12" cy="12" r="5" opacity=".3" />
      <path className="g-spin" d="M12 12 L12 3 A9 9 0 0 1 20.2 8.3 Z" fill="currentColor" stroke="none" opacity=".55" />
      <circle className="g-blip" cx="16.5" cy="8.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  bars: (
    <>
      <path d="M3 21h18" opacity=".45" />
      <rect className="g-bar" style={{ animationDelay: "0s" }} x="4.5" y="9" width="3.5" height="11" rx="1" fill="currentColor" stroke="none" opacity=".45" />
      <rect className="g-bar" style={{ animationDelay: "-.6s" }} x="10.25" y="12" width="3.5" height="8" rx="1" fill="currentColor" stroke="none" opacity=".45" />
      <rect className="g-bar g-bar-win" x="16" y="4" width="3.5" height="16" rx="1" fill="currentColor" stroke="none" />
    </>
  ),
  type: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" opacity=".4" />
      <path className="g-line" style={{ animationDelay: "0s" }} d="M7 9h10" />
      <path className="g-line" style={{ animationDelay: ".35s" }} d="M7 12.5h7" />
      <path className="g-line" style={{ animationDelay: ".7s" }} d="M7 16h9" />
      <path className="g-caret" d="M17.5 14.5v3" strokeWidth="1.8" />
    </>
  ),
  stars: (
    <>
      <path className="g-pop" d="M12 3.5l2.5 5.2 5.6.8-4.1 3.9 1 5.6L12 16.3 7 19l1-5.6-4.1-3.9 5.6-.8z" fill="currentColor" stroke="none" />
      <path className="g-twinkle" style={{ animationDelay: "-.4s" }} d="M20 2.5v3M18.5 4h3" strokeWidth="1.3" />
      <path className="g-twinkle" style={{ animationDelay: "-1.1s" }} d="M3.5 17v2.4M2.3 18.2h2.4" strokeWidth="1.3" />
    </>
  ),
  pin: (
    <>
      <ellipse className="g-ripple" cx="12" cy="20" rx="6" ry="1.8" opacity=".6" />
      <g className="g-bob">
        <path d="M12 17s-5.5-5-5.5-9a5.5 5.5 0 0 1 11 0c0 4-5.5 9-5.5 9z" fill="currentColor" fillOpacity=".2" />
        <circle cx="12" cy="8" r="2" fill="currentColor" stroke="none" />
      </g>
    </>
  ),
  chart: (
    <>
      <path d="M3.5 20.5h17" opacity=".45" />
      <path className="g-draw" pathLength={1} d="M4 16.5l4.5-4.5 3.5 3 7.5-8" />
      <circle className="g-blip" cx="19.5" cy="7" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  grid: (
    <>
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} className="g-cell" style={{ animationDelay: `${((r * 3 + c) * 0.17) % 1.5}s` }} x={4 + c * 5.8} y={4 + r * 5.8} width="4.4" height="4.4" rx="1.1" fill="currentColor" stroke="none" />
        )),
      )}
    </>
  ),
  sparkle: (
    <>
      <path className="g-pop" d="M11 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z" fill="currentColor" stroke="none" />
      <path className="g-twinkle" style={{ animationDelay: "-.5s" }} d="M18.5 15c.3 1.6 1 2.3 2.5 2.5-1.5.3-2.2 1-2.5 2.5-.3-1.5-1-2.2-2.5-2.5 1.5-.2 2.2-.9 2.5-2.5z" fill="currentColor" stroke="none" />
    </>
  ),
  road: (
    <>
      <path d="M8 3 4 21M16 3l4 18" opacity=".55" />
      <path className="g-dash" d="M12 2v20" strokeDasharray="2.5 3" />
    </>
  ),
  pages: (
    <>
      <rect className="g-fan-b" x="6" y="4" width="11" height="14" rx="2" opacity=".45" />
      <g className="g-fan-f">
        <rect x="7" y="6" width="11" height="14" rx="2" fill="currentColor" fillOpacity=".18" />
        <path d="M10 10.5h5M10 13.5h3.5" />
      </g>
    </>
  ),
  book: (
    <>
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z" opacity=".55" />
      <path className="g-flip" d="M12 6.5c2-1.5 5-2 8.5-1.5v13c-3.5-.5-6.5 0-8.5 1.5z" fill="currentColor" fillOpacity=".25" />
      <path d="M12 6.5v13" />
    </>
  ),
  trophy: (
    <>
      <path d="M4 20.5h16" opacity=".45" />
      <rect x="5" y="14" width="3" height="5" rx=".8" fill="currentColor" stroke="none" opacity=".4" />
      <rect x="10.5" y="11" width="3" height="8" rx=".8" fill="currentColor" stroke="none" opacity=".6" />
      <rect className="g-bar g-bar-win" x="16" y="6" width="3" height="13" rx=".8" fill="currentColor" stroke="none" />
      <path className="g-twinkle" d="M17.5 1.8v2.4M16.3 3h2.4" strokeWidth="1.3" />
    </>
  ),
  scan: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5 5" strokeWidth="2" />
      <path className="g-scanline" d="M6.5 10.5h8" strokeWidth="1.3" opacity=".9" />
    </>
  ),
};
