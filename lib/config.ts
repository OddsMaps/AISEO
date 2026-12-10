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
    /** Leave empty until there is a real number: a fake phone in schema hurts trust. */
    phone: "",
    /** Must match the verified Google Business Profile exactly (NAP consistency). */
    address: {
      street: "399 Lafayette St, 7th Floor",
      city: "New York",
      region: "NY",
      postalCode: "10003",
      country: "US",
    },
  },
  /** Topics the brand should be known for (schema knowsAbout, entity signals for AI). */
  knowsAbout: [
    "Generative engine optimization",
    "AI search visibility",
    "Answer engine optimization",
    "ChatGPT recommendations",
    "Google AI Overviews",
    "Local SEO",
    "Structured data",
  ],
  /** Official profiles. Shown in the footer and used as schema sameAs (entity signals for AI). */
  social: [
    { name: "X", handle: "@rankonairesults", url: "https://x.com/rankonairesults" },
    { name: "Instagram", handle: "@getroar", url: "https://www.instagram.com/getroar" },
  ],
  // Add LinkedIn, YouTube, Crunchbase, Google Business Profile URL as they go live
  sameAs: ["https://x.com/rankonairesults", "https://www.instagram.com/getroar"] as string[],
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  /** Real scarcity only. Set to null to hide the badge. */
  MONTHLY_SPOTS_REMAINING: 6 as number | null,
  cta: {
    long: "Get my free AI visibility review",
    short: "Book my strategy call",
  },
  trustLine: "No obligation · Takes 60 seconds · Your data stays private",
} as const;

/** Client dashboard (app subdomain). */
export const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.roarvisibility.com";

export const engines = [
  "ChatGPT",
  "Gemini",
  "Perplexity",
  "Claude",
  "Copilot",
  "AI Overviews",
] as const;
export type Engine = (typeof engines)[number];
