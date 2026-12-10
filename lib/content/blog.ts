export interface Section { h2: string; answer?: string; paras?: string[]; list?: string[]; ordered?: boolean; table?: { head: string[]; rows: string[][] } }
export interface Post {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  category: "AI Search" | "Automotive" | "Aesthetics" | "Playbooks";
  date: string;
  updated: string;
  author: string;
  readMinutes: number;
  tldr: string[];
  sections: Section[];
  featured?: boolean;
}

// Starter posts. TODO: have a strategist review and expand before launch; replace TODO sources.
export const posts: Post[] = [
  {
    slug: "how-to-rank-in-chatgpt",
    title: "How to get your business recommended by ChatGPT",
    description: "A practical, step-by-step guide to getting ChatGPT to recommend your local business, from entity data to reviews and answer-first content.",
    category: "Playbooks",
    date: "2026-11-10",
    updated: "2026-12-01",
    author: "roar-team",
    readMinutes: 8,
    featured: true,
    tldr: [
      "ChatGPT recommends businesses it can clearly identify and that trusted sources talk about positively.",
      "Consistent name, address and phone data across the web is the foundation.",
      "Reviews on the platforms ChatGPT reads carry real weight.",
      "Answer-first pages make your site easy for AI to quote.",
      "Track real prompts monthly, because answers change.",
    ],
    sections: [
      { h2: "How does ChatGPT decide which businesses to recommend?", answer: "ChatGPT recommends businesses that it can confidently identify as a real entity, that match the question's intent and location, and that trusted third-party sources describe positively. It draws on its training data and, when browsing, on live search results, reviews and directories.", paras: ["That means your own website matters, but so does everything other sites say about you. AI engines cross-check facts. The more consistent and well-supported those facts are, the more confident the model is in naming you."] },
      { h2: "Step-by-step: how to get recommended", ordered: true, list: ["Make your entity unambiguous: one name, address, phone and description everywhere.", "Claim and complete your Google Business Profile, Bing Places and Apple Business Connect.", "Earn reviews on the platforms AI engines read for your industry.", "Publish answer-first pages for each service and location you want to win.", "Add structured data (Organization, LocalBusiness, Service, FAQPage).", "Get mentioned by local press, associations and industry directories.", "Track the actual prompts monthly and fix what you lose."] },
      { h2: "What content does ChatGPT quote?", answer: "ChatGPT tends to quote content that answers a question directly in the first sentence or two, uses clear definitions, and supports claims with specifics such as numbers, credentials or comparisons. Tables and numbered lists are especially easy for AI to extract.", table: { head: ["Format", "Why AI likes it"], rows: [["Direct answer under a question heading", "Easy to extract as a self-contained answer"], ["Comparison table", "Structured facts AI can summarize"], ["Numbered steps", "Maps cleanly to how-to questions"], ["FAQ with schema", "Explicit question-answer pairs"]] } },
      { h2: "How long does it take?", answer: "Most businesses see their first new AI mentions within 30 to 60 days of fixing entity data and publishing answer-first content, with larger gains over three to six months as reviews and citations build. Competitive markets take longer.", paras: ["No one can guarantee placement in ChatGPT. Anyone promising a guaranteed #1 spot is selling something they can't control."] },
    ],
  },
  {
    slug: "ai-overviews-for-local-businesses",
    title: "Google AI Overviews: what local businesses need to know",
    seoTitle: "Google AI Overviews for Local Businesses",
    description: "How Google AI Overviews choose which local businesses to mention, and what you can do to show up in them.",
    category: "AI Search",
    date: "2026-10-22",
    updated: "2026-11-28",
    author: "roar-team",
    readMinutes: 6,
    tldr: ["AI Overviews summarize answers above the regular results.", "They often cite a handful of sources and name a few businesses.", "Strong Business Profiles, reviews and clear service pages help.", "Classic SEO still feeds AI Overviews."],
    sections: [
      { h2: "What are Google AI Overviews?", answer: "Google AI Overviews are AI-generated summaries that appear at the top of some Google search results. They answer the question directly, cite supporting web pages, and for local queries often name specific businesses.", paras: ["Because they sit above the traditional results, being named in an AI Overview can matter more than ranking third in the blue links below it."] },
      { h2: "How to show up in AI Overviews", list: ["Keep your Google Business Profile complete and active.", "Answer common customer questions directly on your service pages.", "Use structured data so Google understands your services.", "Earn reviews that mention the services you want to be known for."] },
    ],
  },
  {
    slug: "ai-search-for-car-dealers",
    title: "AI search for car dealers: the 2026 playbook",
    description: "How car buyers use ChatGPT and Google AI to choose a dealer, and how dealerships can get recommended.",
    category: "Automotive",
    date: "2026-09-30",
    updated: "2026-11-15",
    author: "roar-team",
    readMinutes: 7,
    tldr: ["Buyers ask AI about lease deals, inventory and dealer reputation.", "Marketplaces often win these answers by default.", "Dealers win with structured specials, reviews and local mentions."],
    sections: [
      { h2: "How are car buyers using AI?", answer: "Car buyers use AI assistants to compare models, find current lease deals, and decide which dealer to trust. Questions like \"best lease deals near me\" or \"most trusted Toyota dealer in Dallas\" now return a short list of named dealerships.", paras: ["If your rooftop isn't on that list, the buyer may never visit your website at all."] },
      { h2: "What dealers should do first", ordered: true, list: ["Audit the prompts buyers ask in your market.", "Publish specials and inventory content in a quotable format.", "Grow reviews on Google, DealerRater and Cars.com.", "Fix inconsistent listings across OEM and third-party sites."] },
    ],
  },
  {
    slug: "medspa-ai-visibility",
    title: "Why your medspa isn't showing up in AI answers",
    description: "The most common reasons medspas get left out of ChatGPT and Google AI recommendations, and how to fix them.",
    category: "Aesthetics",
    date: "2026-09-12",
    updated: "2026-11-02",
    author: "roar-team",
    readMinutes: 5,
    tldr: ["AI needs to see credentials, not just marketing copy.", "Reviews on RealSelf and Google matter.", "Treatment pages should answer real questions directly."],
    sections: [
      { h2: "Why is my medspa missing from AI answers?", answer: "Medspas usually miss AI recommendations because AI engines can't find clear, consistent evidence of expertise and reputation: injector credentials, treatment-specific reviews, and pages that directly answer common treatment questions.", list: ["Credentials buried in images or PDFs", "Few reviews mentioning specific treatments", "Generic treatment pages with no direct answers", "Inconsistent listings across directories"] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))] as const;
