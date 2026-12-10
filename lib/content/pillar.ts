import type { Section } from "./blog";

// Pillar page structure. TODO: expand each section toward the 3,000+ word target with real research and sources.
export const pillar = {
  title: "The complete guide to AI search visibility (GEO)",
  description: "Everything local businesses need to know about getting recommended by ChatGPT, Gemini, Perplexity and Google AI Overviews, from how AI picks winners to a step-by-step plan.",
  updated: "2026-12-05",
  author: "roar-team",
  tldr: [
    "AI search visibility is how often AI assistants recommend your business.",
    "AI answers name two or three businesses, so being included matters more than ranking.",
    "AI engines rely on entity clarity, reviews, citations and quotable content.",
    "You can measure it by tracking real buyer prompts across AI engines.",
    "Most businesses see first gains in 30–60 days.",
  ],
  sections: [
    { h2: "What is AI search visibility?", answer: "AI search visibility is a measure of how often, and how favorably, AI assistants such as ChatGPT, Gemini, Perplexity, Claude, Copilot and Google AI Overviews mention or recommend a business when people ask questions related to what it sells. It is the AI-era equivalent of search rankings.", paras: ["Optimizing for it is often called generative engine optimization (GEO) or answer engine optimization (AEO)."] },
    { h2: "Why does AI search visibility matter for local businesses?", answer: "AI assistants answer with a short list, usually two or three businesses, instead of ten links. If your business isn't in that list, the customer may never see you. As more people ask AI for recommendations, being named becomes a direct driver of calls, bookings and visits." },
    { h2: "How do AI engines decide which businesses to recommend?", answer: "AI engines recommend businesses they can identify confidently and that trusted sources describe positively. They weigh consistent business facts across the web, reviews and ratings, relevant pages that directly answer the question, and mentions in directories, press and community discussions.", table: { head: ["Signal", "What AI looks for"], rows: [["Entity clarity", "Consistent name, address, phone, description"], ["Reputation", "Recent, detailed reviews on trusted platforms"], ["Relevance", "Pages that directly answer the question"], ["Authority", "Mentions on sources AI trusts"]] } },
    { h2: "How is AI search different from traditional SEO?", answer: "Traditional SEO tries to rank a page in a list of results. AI search optimization tries to get your business named inside a generated answer. Good SEO still helps, because many AI engines draw on search results, but AI visibility depends more on entity data, reviews and quotable content." },
    { h2: "How do you measure AI search visibility?", answer: "You measure AI visibility by running the real questions your customers ask across AI engines, on a schedule and from relevant locations, and recording whether you're mentioned, where you appear, and which competitors are named instead. The result is a visibility score and share of AI voice over time." },
    { h2: "A step-by-step plan to improve your AI visibility", ordered: true, list: ["Audit 100+ buyer prompts across six AI engines.", "Fix entity data so every listing matches exactly.", "Publish answer-first pages for each service and location.", "Add structured data across the site.", "Grow reviews on the platforms AI reads in your industry.", "Earn mentions from local press, associations and directories.", "Track prompts monthly and double down on what moves."] },
    { h2: "How long does it take to improve AI visibility?", answer: "Most businesses see their first new AI mentions within 30 to 60 days of fixing entity data and publishing answer-first content, and steady gains over three to six months. Competitive markets and multi-location brands take longer. No one can guarantee placement in an AI answer." },
  ] as Section[],
};
