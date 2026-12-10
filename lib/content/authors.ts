// Bylines. Until real people with names, photos and LinkedIn profiles are published,
// content is credited to the ROAR team (an Organization in schema). Fake person names
// hurt E-E-A-T, so never put placeholders here. To add a real author, add an entry with
// kind: "person", then point posts at its slug.
export interface Author { slug: string; name: string; role: string; bio: string; credentials: string[]; sameAs: string[]; image?: string; kind: "person" | "team" }

export const authors: Author[] = [
  {
    slug: "roar-team",
    kind: "team",
    name: "ROAR AI Search Team",
    role: "AI search strategists at ROAR",
    bio: "The ROAR AI Search Team writes ROAR's guides and playbooks on generative engine optimization. We study how ChatGPT, Gemini, Perplexity, Claude and Google AI Overviews answer real customer questions, and we update every guide as the engines change. Each page shows the date it was last reviewed.",
    credentials: ["Generative engine optimization", "AI Overviews", "Local SEO", "Structured data", "Review and citation strategy"],
    sameAs: [],
  },
];

/** Old person slugs now resolve to the team byline (they also 301 in next.config). */
const ALIASES: Record<string, string> = { founder: "roar-team", "head-of-strategy": "roar-team" };

export const getAuthor = (slug: string) => authors.find((a) => a.slug === (ALIASES[slug] ?? slug));

/** Schema author for Article/BlogPosting. */
export const authorSchema = (a: Author) => ({ name: a.name, path: `/authors/${a.slug}`, sameAs: a.sameAs, type: a.kind === "team" ? ("Organization" as const) : ("Person" as const) });
