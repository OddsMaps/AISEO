/**
 * Primary sources cited on guides, posts and glossary pages. Citing authoritative
 * sources is one of the on-page changes the GEO study (Aggarwal et al.) found
 * raises how often AI engines quote a page. Only add URLs that have been checked.
 */
export interface Source { title: string; publisher: string; url: string }

export const S = {
  geoPaper: { title: "GEO: Generative Engine Optimization", publisher: "Aggarwal et al., Princeton University and IIT Delhi (KDD 2024)", url: "https://arxiv.org/abs/2311.09735" },
  googleAi: { title: "Optimizing for generative AI features on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
  googleHelpful: { title: "Creating helpful, reliable, people-first content", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
  googleSchema: { title: "Introduction to structured data markup in Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" },
  googleLocal: { title: "Tips to improve your local ranking on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/7091" },
  openaiBots: { title: "Overview of OpenAI crawlers", publisher: "OpenAI", url: "https://developers.openai.com/api/docs/bots" },
  llmsTxt: { title: "The /llms.txt file", publisher: "llmstxt.org", url: "https://llmstxt.org/" },
  indexNow: { title: "IndexNow protocol", publisher: "IndexNow (Microsoft Bing and partners)", url: "https://www.indexnow.org/" },
} satisfies Record<string, Source>;

/** Sources by content slug (blog posts, guides, pillar). */
export const sourcesBySlug: Record<string, Source[]> = {
  "how-to-rank-in-chatgpt": [S.openaiBots, S.geoPaper, S.googleLocal, S.googleSchema],
  "ai-overviews-for-local-businesses": [S.googleAi, S.googleLocal, S.googleSchema],
  "ai-search-for-car-dealers": [S.googleLocal, S.googleAi, S.openaiBots],
  "medspa-ai-visibility": [S.googleLocal, S.googleAi, S.geoPaper],
  "how-chatgpt-chooses-businesses": [S.openaiBots, S.geoPaper, S.googleLocal],
  "ai-seo-vs-traditional-seo": [S.geoPaper, S.googleAi, S.googleHelpful],
  "how-to-show-up-in-google-ai-overviews": [S.googleAi, S.googleHelpful, S.googleSchema],
  "how-to-rank-in-perplexity": [S.geoPaper, S.indexNow, S.googleHelpful],
  "ai-visibility-for-car-dealerships": [S.googleLocal, S.googleAi, S.openaiBots],
  "ai-visibility-for-medspas": [S.googleLocal, S.googleAi, S.geoPaper],
  "how-reviews-affect-ai-recommendations": [S.googleLocal, S.geoPaper],
  "schema-markup-for-ai-search": [S.googleSchema, S.googleAi, S.llmsTxt],
  "ai-search-visibility": [S.geoPaper, S.googleAi, S.googleLocal, S.googleSchema, S.openaiBots, S.llmsTxt],
};
