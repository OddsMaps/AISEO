import type { Section } from "./blog";

export interface Guide { slug: string; title: string; description: string; updated: string; author: string; tldr: string[]; sections: Section[]; related: string[] }

// Cluster guides. Starter content: TODO expand each to 1,500+ words with real data and sources before launch.
export const guides: Guide[] = [
  {
    slug: "how-chatgpt-chooses-businesses",
    title: "How ChatGPT chooses which businesses to recommend",
    description: "The signals ChatGPT uses to decide which local businesses to name, and how to strengthen each one.",
    updated: "2026-12-01", author: "head-of-strategy",
    tldr: ["ChatGPT favors businesses it can identify with confidence.", "Third-party sources matter as much as your own site.", "Reviews, citations and clear service pages are the biggest levers."],
    sections: [
      { h2: "What signals does ChatGPT use to recommend a business?", answer: "ChatGPT draws on entity clarity (consistent business facts across the web), reputation signals (reviews and ratings on trusted platforms), topical relevance (pages that directly match the question) and third-party mentions (press, directories, community discussions). When it browses, live search results also shape the answer." },
      { h2: "Which signals can you control?", table: { head: ["Signal", "How to improve it"], rows: [["Entity clarity", "Identical name, address, phone and description everywhere"], ["Reviews", "Steady, genuine reviews on the platforms AI reads"], ["Relevance", "Answer-first service and location pages"], ["Mentions", "Local press, associations, industry directories"]] } },
    ],
    related: ["ai-seo-vs-traditional-seo", "how-reviews-affect-ai-recommendations"],
  },
  {
    slug: "ai-seo-vs-traditional-seo",
    title: "AI SEO vs traditional SEO: what's different",
    description: "How optimizing for AI answers differs from ranking in Google's blue links, and why you need both.",
    updated: "2026-11-25", author: "founder",
    tldr: ["Traditional SEO wins a ranked list; AI SEO wins a short answer.", "AI SEO leans harder on entity data, reviews and citations.", "Good SEO is still the foundation for AI visibility."],
    sections: [
      { h2: "What is the difference between AI SEO and traditional SEO?", answer: "Traditional SEO aims to rank a page in a list of search results. AI SEO, also called generative engine optimization (GEO), aims to get your business named inside an AI-generated answer. The second depends more on how clearly AI understands your business and how trusted sources describe it." },
      { h2: "Side-by-side comparison", table: { head: ["", "Traditional SEO", "AI SEO (GEO)"], rows: [["Goal", "Rank a page", "Be named in the answer"], ["Output", "10 links", "2–3 businesses"], ["Key signals", "Links, keywords, technical", "Entities, reviews, citations, quotable content"], ["Measurement", "Rank tracking", "Prompt tracking across AI engines"]] } },
    ],
    related: ["how-chatgpt-chooses-businesses", "schema-markup-for-ai-search"],
  },
  {
    slug: "how-to-show-up-in-google-ai-overviews",
    title: "How to show up in Google AI Overviews",
    description: "A practical checklist for getting your business cited or named in Google AI Overviews.",
    updated: "2026-11-20", author: "head-of-strategy",
    tldr: ["AI Overviews draw on pages that already rank well.", "Direct answers and structured data help.", "Google Business Profile matters for local queries."],
    sections: [
      { h2: "How does Google choose sources for AI Overviews?", answer: "Google AI Overviews summarize information from pages Google already considers helpful and relevant, usually ones that rank well for the query. Pages that answer the question directly, demonstrate expertise and use structured data are easier for Google to cite." },
      { h2: "Checklist", ordered: true, list: ["Answer the query in the first 40–60 words of the section.", "Use question-style headings that match real searches.", "Add FAQPage, Service and LocalBusiness schema.", "Keep your Google Business Profile complete.", "Earn reviews that mention your key services."] },
    ],
    related: ["schema-markup-for-ai-search", "ai-seo-vs-traditional-seo"],
  },
  {
    slug: "how-to-rank-in-perplexity",
    title: "How to rank in Perplexity",
    description: "How Perplexity picks and cites sources, and how local businesses can get recommended in its answers.",
    updated: "2026-11-18", author: "head-of-strategy",
    tldr: ["Perplexity cites its sources openly.", "Fresh, well-structured pages get cited more.", "Being mentioned on trusted third-party sites helps."],
    sections: [
      { h2: "How does Perplexity choose sources?", answer: "Perplexity searches the web in real time and cites the sources it uses in every answer. It favors pages that are relevant, recently updated, clearly structured and from domains it trusts, which makes freshness and third-party mentions especially important." },
    ],
    related: ["how-chatgpt-chooses-businesses", "how-reviews-affect-ai-recommendations"],
  },
  {
    slug: "ai-visibility-for-car-dealerships",
    title: "AI visibility for car dealerships",
    description: "The complete guide to getting your dealership recommended by ChatGPT, Gemini and Google AI.",
    updated: "2026-11-30", author: "founder",
    tldr: ["Buyers ask AI about lease deals, inventory and dealer reputation.", "Marketplaces win by default unless dealers act.", "Structured specials, reviews and local mentions move the needle."],
    sections: [
      { h2: "How do car buyers use AI to choose a dealership?", answer: "Car buyers ask AI assistants to compare models, find lease deals and recommend trustworthy dealers nearby. The AI usually names two or three dealerships, drawn from reviews, listings, inventory sites and local news." },
      { h2: "The dealership AI visibility playbook", ordered: true, list: ["Track the sales and service prompts in your market.", "Publish specials and model pages AI can quote.", "Grow reviews on Google, DealerRater and Cars.com.", "Fix listing inconsistencies across OEM and third-party sites.", "Earn local press and community mentions."] },
    ],
    related: ["how-chatgpt-chooses-businesses", "how-reviews-affect-ai-recommendations"],
  },
  {
    slug: "ai-visibility-for-medspas",
    title: "AI visibility for medspas",
    description: "How medspas can get recommended by ChatGPT and Google AI for Botox, filler and other treatments.",
    updated: "2026-11-28", author: "head-of-strategy",
    tldr: ["Treatment prompts are where medspas win or lose.", "Injector credentials must be visible to AI.", "RealSelf and Google reviews carry weight."],
    sections: [
      { h2: "How do clients use AI to choose a medspa?", answer: "Clients ask AI who offers the best Botox, filler or laser treatments nearby, and which injectors are most trusted. AI answers name a few practices based on reviews, credentials, treatment pages and directory profiles." },
      { h2: "The medspa AI visibility playbook", ordered: true, list: ["Build one answer-first page per treatment.", "Publish injector bios with credentials in text, not images.", "Grow treatment-specific reviews.", "Complete RealSelf and other aesthetics directory profiles."] },
    ],
    related: ["how-reviews-affect-ai-recommendations", "schema-markup-for-ai-search"],
  },
  {
    slug: "how-reviews-affect-ai-recommendations",
    title: "How reviews affect AI recommendations",
    description: "Why reviews are one of the strongest signals in AI search, and how to build them the right way.",
    updated: "2026-11-15", author: "head-of-strategy",
    tldr: ["AI engines read reviews to judge reputation.", "Volume, recency and specificity all matter.", "Reviews on industry platforms carry extra weight."],
    sections: [
      { h2: "Do reviews affect whether AI recommends you?", answer: "Yes. AI engines use reviews to judge which businesses are trusted and what they're known for. Businesses with steady, recent, detailed reviews on the platforms AI reads are recommended more often, especially for \"best\" and \"near me\" questions." },
    ],
    related: ["how-chatgpt-chooses-businesses", "ai-visibility-for-medspas"],
  },
  {
    slug: "schema-markup-for-ai-search",
    title: "Schema markup for AI search",
    description: "Which structured data types help AI engines understand your business, with examples.",
    updated: "2026-11-10", author: "head-of-strategy",
    tldr: ["Schema tells machines what your content means.", "Organization, LocalBusiness, Service and FAQPage matter most.", "Only mark up what's visible on the page."],
    sections: [
      { h2: "Does schema markup help with AI search?", answer: "Schema markup helps AI engines and search engines understand what your pages describe: your business, services, locations and FAQs. It doesn't guarantee recommendations, but it removes ambiguity, which makes your facts easier to trust and reuse." },
      { h2: "The schema types that matter most", table: { head: ["Type", "Use it for"], rows: [["Organization / LocalBusiness", "Who you are, where you are, how to contact you"], ["Service", "Each service you offer"], ["FAQPage", "Question-and-answer content"], ["BreadcrumbList", "Site structure"], ["Review", "Only real, visible, attributed reviews"]] } },
    ],
    related: ["how-to-show-up-in-google-ai-overviews", "ai-seo-vs-traditional-seo"],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
