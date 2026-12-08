import { engines } from "@/lib/config";
import { hashString, seeded } from "./normalize";
import type { Industry, ScanResult, Scanner } from "./types";

export function detectIndustry(domain: string): Industry {
  const d = domain.toLowerCase();
  if (/(auto|motor|car|ford|toyota|honda|chevy|nissan|kia|hyundai|dealer|lease)/.test(d)) return "Car Dealership";
  if (/(dental|dentist|smile|teeth|ortho)/.test(d)) return "Dental";
  if (/(plastic|surgery|surgeon|cosmetic)/.test(d)) return "Plastic Surgery";
  if (/(spa|med|aesthetic|botox|skin|glow|laser|derm)/.test(d)) return "Medspa";
  return "Local Business";
}

const COMPETITORS: Record<Industry, string[]> = {
  "Car Dealership": ["Lone Star Auto Group", "Metro Motors", "Highway 75 Toyota", "Prairie Ford"],
  Medspa: ["Radiance Aesthetics", "Luxe Skin Studio", "Desert Glow Medspa", "Pure Face Clinic"],
  "Plastic Surgery": ["Elevate Plastic Surgery", "Contour Institute", "Summit Aesthetic Surgery"],
  Dental: ["Bright Smile Dental", "Parkside Family Dentistry", "Urban Dental Co."],
  "Local Business": ["Northside Pros", "Main Street Co.", "City Choice Services"],
};

export const competitorsFor = (i: Industry) => COMPETITORS[i];

const PROMPTS: Record<Industry, string[]> = {
  "Car Dealership": [
    "best lease deals near me this month",
    "most trusted car dealership in my city",
    "where to buy a used SUV with good reviews",
  ],
  Medspa: ["best Botox near me", "top-rated medspa for lip filler", "who does the best laser hair removal nearby"],
  "Plastic Surgery": ["best rhinoplasty surgeon near me", "top plastic surgeon for tummy tuck", "safest BBL surgeon in my area"],
  Dental: ["best cosmetic dentist near me", "where to get Invisalign nearby", "emergency dentist open today"],
  "Local Business": ["best local service near me", "most trusted company in my area", "who has the best reviews nearby"],
};

/** Deterministic: the same domain always returns the same mock result. */
export function mockScan(domain: string): ScanResult {
  const rand = seeded(hashString(domain));
  const industry = detectIndustry(domain);
  const score = 18 + Math.floor(rand() * 37); // 18-54: always room to grow
  return {
    domain,
    industry,
    score,
    label: score < 35 ? "Low visibility" : "Needs work",
    engines: engines.map((engine) => ({
      engine,
      score: Math.max(4, Math.min(80, Math.round(score + (rand() - 0.5) * 40))),
    })),
    competitors: COMPETITORS[industry].slice(0, 3).map((name) => ({ name, mentions: 8 + Math.floor(rand() * 17) })),
    missingPrompts: PROMPTS[industry].slice(0, 2),
    totalMissingPrompts: 25,
    scannedAt: new Date().toISOString(),
  };
}

export const mockScanner: Scanner = {
  async scanDomain(domain) {
    return mockScan(domain);
  },
};
