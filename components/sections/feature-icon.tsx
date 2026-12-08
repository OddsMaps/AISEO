import { BarChart3, Gauge, LineChart, MapPin, PenLine, Star } from "lucide-react";
import type { Feature } from "@/lib/content/features";

const MAP = { Gauge, BarChart3, PenLine, Star, MapPin, LineChart };
export function FeatureIcon({ name, className }: { name: Feature["icon"]; className?: string }) {
  const I = MAP[name];
  return <I aria-hidden className={className ?? "size-5"} strokeWidth={1.75} />;
}
