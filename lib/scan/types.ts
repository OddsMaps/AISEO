import type { Engine } from "@/lib/config";

export type Industry =
  | "Car Dealership"
  | "Medspa"
  | "Plastic Surgery"
  | "Dental"
  | "Local Business";

export interface ScanResult {
  domain: string;
  industry: Industry;
  score: number; // 0-100
  label: "Low visibility" | "Needs work";
  engines: { engine: Engine; score: number }[];
  competitors: { name: string; mentions: number }[];
  missingPrompts: string[];
  totalMissingPrompts: number;
  scannedAt: string;
}

export interface Scanner {
  scanDomain(domain: string): Promise<ScanResult>;
}
