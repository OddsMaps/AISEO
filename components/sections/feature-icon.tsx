import type { Feature } from "@/lib/content/features";
import { Glyph, type GlyphKind } from "@/components/ui/glyph";

const MAP: Record<Feature["icon"], GlyphKind> = { Gauge: "radar", BarChart3: "bars", PenLine: "type", Star: "stars", MapPin: "pin", LineChart: "chart" };

/** Feature glyph: ROAR's animated tile for each product feature. */
export function FeatureIcon({ name, size = 44, className }: { name: Feature["icon"]; size?: number; className?: string }) {
  return <Glyph kind={MAP[name]} size={size} className={className} />;
}
