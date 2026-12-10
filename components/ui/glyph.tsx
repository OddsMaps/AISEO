import { cn } from "@/lib/utils";

export type GlyphKind =
  | "radar" | "bars" | "type" | "stars" | "pin" | "chart"
  | "grid" | "sparkle" | "road" | "pages" | "book" | "trophy" | "scan" | "chat" | "users" | "list";

/**
 * ROAR's product glyphs: a fine monoline mark in a hairline square, with one
 * orange accent. Still by default; a small motion plays only while an
 * ancestor with the `group` class is hovered. Pure SVG + CSS, decorative.
 */
export function Glyph({ kind, size = 44, className }: { kind: GlyphKind; size?: number; className?: string }) {
  return (
    <span aria-hidden className={cn("glyph", className)} style={{ width: size, height: size, borderRadius: Math.round(size * 0.3) }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: size * 0.5, height: size * 0.5 }}>
        {ART[kind]}
      </svg>
    </span>
  );
}

const ART: Record<GlyphKind, React.ReactNode> = {
  radar: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" opacity=".5" />
      <path className="g-spin" d="M12 12 L18 6" />
      <circle className="g-acc g-blip" cx="7" cy="8.6" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  bars: (
    <>
      <path d="M4 20h16" />
      <path className="g-bar" d="M7 17v-5" />
      <path className="g-bar" style={{ animationDelay: "-.6s" }} d="M12 17v-3" />
      <path className="g-acc g-bar-win" d="M17 17V7" />
    </>
  ),
  type: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path className="g-line" d="M8 9.5h8" />
      <path className="g-line" style={{ animationDelay: ".3s" }} d="M8 13h5" />
      <path className="g-acc g-caret" d="M15.5 11.5v3" />
    </>
  ),
  stars: (
    <>
      <path className="g-pop" d="M12 4.5l2.2 4.6 5 .7-3.6 3.5.9 5L12 15.9l-4.5 2.4.9-5-3.6-3.5 5-.7z" />
      <circle className="g-acc g-twinkle" cx="19.5" cy="4.5" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  pin: (
    <>
      <g className="g-bob">
        <path d="M12 19s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10z" />
        <circle className="g-acc" cx="12" cy="9" r="1.8" fill="currentColor" stroke="none" />
      </g>
    </>
  ),
  chart: (
    <>
      <path d="M4 20h16" />
      <path className="g-draw" pathLength={1} d="M5 16l4-4 3 2.5 6-6.5" />
      <circle className="g-acc g-blip" cx="18" cy="8" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  grid: (
    <>
      <rect x="4.5" y="4.5" width="6" height="6" rx="1.5" />
      <rect x="13.5" y="4.5" width="6" height="6" rx="1.5" />
      <rect x="4.5" y="13.5" width="6" height="6" rx="1.5" />
      <rect className="g-acc g-pop" x="13.5" y="13.5" width="6" height="6" rx="1.5" />
    </>
  ),
  chat: (
    <>
      <path d="M7.5 4.5h9a2.5 2.5 0 0 1 2.5 2.5v6.5a2.5 2.5 0 0 1-2.5 2.5H11.5L7.5 19.5V16a2.5 2.5 0 0 1-2.5-2.5V7a2.5 2.5 0 0 1 2.5-2.5z" />
      <path className="g-bar" d="M9 9h6" />
      <path className="g-bar" style={{ animationDelay: "-.6s" }} d="M9 12h3.5" />
      <circle className="g-acc g-blip" cx="19" cy="5" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" />
      <circle className="g-acc g-blip" cx="16.5" cy="9" r="2.2" fill="currentColor" stroke="none" />
      <path className="g-draw" pathLength={1} d="M16 14.3c2.3.2 3.9 1.8 4.5 4.7" />
    </>
  ),
  list: (
    <>
      <path d="M9 6.5h10M9 12h10M9 17.5h6" />
      <circle cx="5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle className="g-acc g-blip" cx="5" cy="17.5" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  sparkle: (
    <>
      <path className="g-pop" d="M11 4c.6 4 2.6 6 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5C8.4 10 10.4 8 11 4z" />
      <circle className="g-acc g-twinkle" cx="18.5" cy="17.5" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  road: (
    <>
      <path d="M8.5 4 5 20M15.5 4 19 20" />
      <path className="g-acc g-dash" d="M12 5v14" strokeDasharray="2 3" />
    </>
  ),
  pages: (
    <>
      <path className="g-fan-b" d="M15 4H8a2 2 0 0 0-2 2v10" opacity=".5" />
      <rect className="g-fan-f" x="9" y="7" width="10" height="13" rx="2" />
      <path className="g-acc" d="M12 11.5h4" />
    </>
  ),
  book: (
    <>
      <path d="M12 7c-2-1.4-4.6-1.8-7.5-1.4v12c2.9-.4 5.5 0 7.5 1.4 2-1.4 4.6-1.8 7.5-1.4v-12C16.6 5.2 14 5.6 12 7z" />
      <path className="g-acc" d="M12 7v12" />
    </>
  ),
  trophy: (
    <>
      <path d="M4 20h16" />
      <path d="M7 17v-3" />
      <path d="M12 17v-6" />
      <path className="g-acc g-bar-win" d="M17 17V6" />
    </>
  ),
  scan: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 4.5 4.5" />
      <path className="g-acc g-scanline" d="M7.5 10.5h6" />
    </>
  ),
};
