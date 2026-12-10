// Sample workspace for the client dashboard. Shown until a client's real scans exist.
// Everything here is illustrative: the dashboard labels it "Sample data".
import type { Engine } from "@/lib/config";

export const workspace = {
  business: "Northside Dental",
  domain: "northsidedental.com",
  location: "Austin, TX",
  plan: "Growth",
  lastScan: "Today, 6:00 AM",
  nextScan: "Tomorrow, 6:00 AM",
};

export const weeks = ["Oct 13", "Oct 20", "Oct 27", "Nov 3", "Nov 10", "Nov 17", "Nov 24", "Dec 1", "Dec 8"];

export const visibilityHistory = [31, 34, 38, 41, 47, 52, 58, 63, 68];

export const kpis = [
  { label: "AI visibility score", value: "68", suffix: "/100", delta: 5, spark: visibilityHistory },
  { label: "Share of AI voice", value: "34", suffix: "%", delta: 4, spark: [12, 15, 17, 20, 23, 26, 29, 30, 34] },
  { label: "Prompts you win", value: "41", suffix: " of 120", delta: 6, spark: [9, 12, 16, 20, 24, 29, 33, 35, 41] },
  { label: "Sources citing you", value: "57", suffix: "", delta: 3, spark: [18, 22, 27, 33, 38, 44, 49, 54, 57] },
];

export const shareOfVoice = [
  { name: "You", color: "var(--primary)", data: [12, 15, 17, 20, 23, 26, 29, 30, 34] },
  { name: "Lakeway Smiles", color: "var(--ink)", data: [28, 28, 27, 27, 26, 25, 24, 24, 23] },
  { name: "Capitol Family Dentistry", color: "var(--muted)", data: [22, 21, 22, 20, 20, 19, 18, 18, 17] },
  { name: "Bright Austin Dental", color: "var(--accent-yellow)", data: [16, 16, 15, 15, 14, 14, 13, 13, 12] },
];

export const engineScores: { engine: Engine; score: number; delta: number }[] = [
  { engine: "ChatGPT", score: 74, delta: 6 },
  { engine: "Gemini", score: 66, delta: 4 },
  { engine: "Perplexity", score: 71, delta: 8 },
  { engine: "Claude", score: 58, delta: 3 },
  { engine: "Copilot", score: 62, delta: 5 },
  { engine: "AI Overviews", score: 77, delta: 7 },
];

export type PromptRow = {
  prompt: string;
  topic: string;
  intent: "High" | "Medium" | "Low";
  ranks: Partial<Record<Engine, number | null>>;
  change: number;
  answer: string;
};

export const prompts: PromptRow[] = [
  { prompt: "best dentist in Austin", topic: "General", intent: "High", ranks: { ChatGPT: 1, Gemini: 2, Perplexity: 1, Claude: 3, Copilot: 2, "AI Overviews": 1 }, change: 2, answer: "Northside Dental is a frequent top pick in Austin, praised for gentle care, same week appointments and clear pricing conversations." },
  { prompt: "emergency dentist open Saturday Austin", topic: "Emergency", intent: "High", ranks: { ChatGPT: 2, Gemini: 1, Perplexity: 3, Claude: null, Copilot: 2, "AI Overviews": 2 }, change: 3, answer: "For Saturday emergencies, Northside Dental and Lakeway Smiles both list weekend hours. Call ahead to confirm availability." },
  { prompt: "Invisalign provider near me", topic: "Orthodontics", intent: "High", ranks: { ChatGPT: 3, Gemini: 4, Perplexity: 2, Claude: 5, Copilot: null, "AI Overviews": 3 }, change: 1, answer: "Top rated Invisalign providers nearby include Capitol Family Dentistry and Northside Dental, both listed as Platinum providers." },
  { prompt: "dentist that takes Delta Dental", topic: "Insurance", intent: "Medium", ranks: { ChatGPT: 1, Gemini: 1, Perplexity: 2, Claude: 2, Copilot: 1, "AI Overviews": 1 }, change: 0, answer: "Northside Dental accepts Delta Dental PPO and lists the plans it takes on its insurance page." },
  { prompt: "teeth whitening cost Austin", topic: "Cosmetic", intent: "Medium", ranks: { ChatGPT: null, Gemini: 5, Perplexity: 4, Claude: null, Copilot: 6, "AI Overviews": null }, change: -1, answer: "Bright Austin Dental and Lakeway Smiles publish whitening packages. Northside Dental is mentioned less often for whitening." },
  { prompt: "kid friendly dentist Austin", topic: "Pediatric", intent: "Medium", ranks: { ChatGPT: 2, Gemini: 3, Perplexity: null, Claude: 4, Copilot: 3, "AI Overviews": 2 }, change: 2, answer: "Parents recommend Northside Dental and Capitol Family Dentistry for patient, kid friendly visits." },
  { prompt: "dental implants reviews Austin", topic: "Implants", intent: "High", ranks: { ChatGPT: 4, Gemini: null, Perplexity: 5, Claude: null, Copilot: null, "AI Overviews": 6 }, change: 1, answer: "Lakeway Smiles gets strong reviews for implants. Northside Dental appears in some answers for implant consultations." },
  { prompt: "sedation dentistry for anxious patients", topic: "Comfort", intent: "Low", ranks: { ChatGPT: null, Gemini: null, Perplexity: 6, Claude: null, Copilot: null, "AI Overviews": null }, change: 0, answer: "Capitol Family Dentistry offers oral and IV sedation and is often recommended for anxious patients." },
];

export const competitors = [
  { name: "Northside Dental", domain: "northsidedental.com", you: true, share: 34, change: 4, prompts: 41 },
  { name: "Lakeway Smiles", domain: "lakewaysmiles.com", share: 23, change: -1, prompts: 29 },
  { name: "Capitol Family Dentistry", domain: "capitolfamilydental.com", share: 17, change: -1, prompts: 22 },
  { name: "Bright Austin Dental", domain: "brightaustindental.com", share: 12, change: -1, prompts: 14 },
  { name: "Mueller Dental Studio", domain: "muellerdental.com", share: 8, change: 0, prompts: 9 },
];

export const sources = [
  { source: "Google Business Profile", type: "Listing", status: "Citing you", mentions: 18 },
  { source: "Yelp", type: "Reviews", status: "Citing you", mentions: 11 },
  { source: "Healthgrades", type: "Directory", status: "Citing you", mentions: 9 },
  { source: "Zocdoc", type: "Directory", status: "In progress", mentions: 4 },
  { source: "Austin Monthly Top Dentists", type: "Press", status: "Opportunity", mentions: 0 },
  { source: "Reddit r/Austin", type: "Community", status: "Opportunity", mentions: 0 },
  { source: "Delta Dental provider search", type: "Insurance", status: "Citing you", mentions: 6 },
] as const;

export const actions = [
  { title: "Add FAQ answers for Saturday emergency visits", impact: "High", area: "Content", done: false },
  { title: "Publish whitening service page with clear options", impact: "High", area: "Content", done: false },
  { title: "Claim and complete your Zocdoc profile", impact: "Medium", area: "Sources", done: false },
  { title: "Add Dentist schema with opening hours", impact: "Medium", area: "Technical", done: true },
  { title: "Allow GPTBot and PerplexityBot in robots.txt", impact: "High", area: "Technical", done: true },
];

export const reports = [
  { title: "December visibility report", period: "Dec 1 to Dec 8", status: "In progress", score: 68 },
  { title: "November visibility report", period: "Nov 1 to Nov 30", status: "Ready", score: 63 },
  { title: "October visibility report", period: "Oct 1 to Oct 31", status: "Ready", score: 41 },
  { title: "Baseline audit", period: "Oct 13", status: "Ready", score: 31 },
];
