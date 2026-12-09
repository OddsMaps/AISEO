/**
 * Single source of truth for brand facts. Used by the navbar, footer,
 * contact page, JSON-LD schema and llms.txt so NAP data never drifts.
 * TODO: replace placeholders with real data before launch.
 */
export const siteConfig = {
  name: "ROAR",
  legalName: "ROAR", // TODO: legal entity name
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://roarvisibility.com",
  /** Use this exact sentence everywhere (entity consistency for AI engines). */
  definition:
    "ROAR is an AI search visibility platform that helps any business get recommended by ChatGPT, Gemini, Perplexity, Claude and Google AI.",
  tagline: "Get recommended when customers ask AI.",
  foundingDate: "2026", // TODO
  contact: {
    email: "hello@roarvisibility.com", // TODO: confirm this inbox exists
    phone: "+1-555-000-0000", // TODO
    address: "TODO: street, city, state, ZIP",
  },
  sameAs: [] as string[], // TODO: LinkedIn, X, YouTube, Crunchbase, G2...
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  /** Real scarcity only. Set to null to hide the badge. */
  MONTHLY_SPOTS_REMAINING: 6 as number | null,
  cta: {
    long: "Get my free AI visibility review",
    short: "Book my strategy call",
  },
  trustLine: "No obligation · Takes 60 seconds · Your data stays private",
} as const;

export const engines = [
  "ChatGPT",
  "Gemini",
  "Perplexity",
  "Claude",
  "Copilot",
  "AI Overviews",
] as const;
export type Engine = (typeof engines)[number];
