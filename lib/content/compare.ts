export interface Comparison { slug: string; title: string; description: string; answer: string; head: string[]; rows: string[][]; verdict: string }
export const comparisons: Comparison[] = [
  {
    slug: "aiseo-vs-traditional-seo-agency",
    title: "ROAR vs a traditional SEO agency",
    description: "An honest comparison of an AI search visibility platform and a traditional SEO agency for local businesses.",
    answer: "A traditional SEO agency focuses on ranking your website in Google's list of results. ROAR focuses on getting your business named inside AI answers from ChatGPT, Gemini, Perplexity and Google AI Overviews, and tracks those answers directly. Many businesses benefit from both.",
    head: ["", "ROAR", "Traditional SEO agency"],
    rows: [["Primary goal", "Be recommended in AI answers", "Rank pages in Google"], ["Tracks AI engines", "Yes, 6 engines", "Rarely"], ["Industry focus", "Any business, with proven industry playbooks", "Usually generalist"], ["Reporting", "Prompt-level AI visibility + rankings", "Keyword rankings and traffic"], ["Content style", "Answer-first, built to be quoted", "Keyword-targeted"]],
    verdict: "If customers in your market are asking AI for recommendations, you need AI visibility work. Keep strong traditional SEO as the foundation.",
  },
  {
    slug: "ai-seo-tools-compared",
    title: "AI SEO tools compared: which one fits your business",
    description: "A fair, table-based look at the types of AI SEO tools available and who each is best for.",
    answer: "AI SEO tools fall into three groups: self-serve AI visibility trackers, content tools that help you write for AI, and done-for-you services that track and fix visibility. The right choice depends on whether you have in-house time to act on the data.",
    head: ["Type", "What you get", "Best for"],
    rows: [["Self-serve trackers", "Dashboards of AI mentions", "Teams with in-house SEO staff"], ["AI content tools", "Drafts optimized for AI answers", "Content teams"], ["Done-for-you (ROAR)", "Tracking + strategy + fulfillment", "Busy owners and multi-location groups"]],
    verdict: "Trackers show the problem; services fix it. Choose based on who will do the work.",
  },
];
export const getComparison = (slug: string) => comparisons.find((c) => c.slug === slug);
