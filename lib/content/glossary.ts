import type { FAQ } from "./faqs";
import { S, type Source } from "./sources";

export interface Term {
  slug: string;
  term: string;
  /** Answer-first definition: one sentence that stands alone in an AI answer. */
  definition: string;
  detail: string;
  whyItMatters: string;
  /** Practical steps a business can take. */
  howTo: string[];
  example: string;
  faqs: FAQ[];
  sources: Source[];
  related: string[];
  seoTitle?: string;
}

export const glossary: Term[] = [
  {
    slug: "geo",
    term: "GEO (Generative Engine Optimization)",
    seoTitle: "What is GEO? Generative Engine Optimization Explained",
    definition: "GEO is the practice of improving how often and how favorably AI engines like ChatGPT, Gemini and Perplexity mention a business in their generated answers.",
    detail: "Where SEO focuses on ranking pages in search results, GEO focuses on being named and cited inside AI-generated answers. The term was popularized by a 2023 research paper from Princeton University and IIT Delhi, which tested how changes to a page affect whether generative engines quote it.",
    whyItMatters: "More customers now ask an AI assistant for a recommendation instead of scrolling search results, and the assistant usually names only two or three businesses. If you are not one of them, you are invisible for that question. GEO is how you earn a place in that short list.",
    howTo: [
      "Make your business facts identical everywhere: name, address, phone, hours and a one-sentence description.",
      "Publish answer-first pages: put a direct, self-contained answer under each question heading.",
      "Support claims with statistics, specifics and cited sources, which the GEO study found raise visibility in AI answers.",
      "Earn reviews and mentions on the third-party sites AI engines read for your industry.",
      "Track the real prompts your customers ask, engine by engine, and fix the ones you lose.",
    ],
    example: "A medspa that adds a clear treatment page answering \"How much does Botox cost in Scottsdale?\", keeps its listings consistent and earns detailed reviews is more likely to be named when someone asks ChatGPT for the best Botox in Scottsdale.",
    faqs: [
      { q: "Is GEO the same as SEO?", a: "No. They overlap, because AI engines often draw on pages that already rank well, but GEO measures success by mentions and citations inside AI answers rather than by position in a list of links." },
      { q: "How long does GEO take to work?", a: "Most businesses see first new AI mentions within one to two months of fixing entity data and publishing answer-first content, with larger gains over three to six months as reviews and citations build." },
    ],
    sources: [S.geoPaper, S.googleAi],
    related: ["aeo", "ai-overviews", "share-of-voice"],
  },
  {
    slug: "aeo",
    term: "AEO (Answer Engine Optimization)",
    seoTitle: "What is AEO? Answer Engine Optimization Explained",
    definition: "AEO is optimizing content so that answer engines and AI assistants can extract it as a direct answer to a user's question.",
    detail: "AEO overlaps heavily with GEO and emphasizes answer-first formatting and structured data. It grew out of optimizing for featured snippets and voice assistants, and now applies to ChatGPT, Perplexity, Gemini and Google AI Overviews.",
    whyItMatters: "Answer engines pull short passages, not whole pages. A page that buries the answer in the fifth paragraph is hard to quote, while a page that answers in the first sentence under a clear question heading is easy to lift, cite and attribute to you.",
    howTo: [
      "Phrase headings as the questions customers actually ask.",
      "Answer each question in the first one or two sentences, then add detail.",
      "Use lists, steps and comparison tables for information that has structure.",
      "Add FAQPage, HowTo and Organization structured data where it fits the content.",
    ],
    example: "Instead of a heading called \"Our approach\", a dental practice uses \"How long does Invisalign take?\" and answers \"Most Invisalign treatments take 12 to 18 months\" in the first line.",
    faqs: [
      { q: "What is the difference between AEO and GEO?", a: "AEO focuses on making content easy to extract as an answer. GEO is broader and also covers the off-site signals, such as reviews, listings and mentions, that decide whether AI recommends a business." },
    ],
    sources: [S.googleAi, S.googleSchema],
    related: ["geo", "llms-txt", "citation"],
  },
  {
    slug: "ai-overviews",
    term: "AI Overviews",
    seoTitle: "What are Google AI Overviews? Definition and Examples",
    definition: "AI Overviews are Google's AI-generated summaries shown at the top of some search results, citing supporting web pages.",
    detail: "For local and commercial queries, AI Overviews often name specific businesses and link to the pages they drew on. Google says the same SEO best practices apply: pages must be indexable and eligible to show a snippet to be used as a source.",
    whyItMatters: "AI Overviews sit above the traditional results, so being named or cited in one can matter more than ranking third in the links below it. Many searchers get their answer from the overview and never scroll.",
    howTo: [
      "Make sure key pages are indexed and allowed to show snippets.",
      "Keep your Google Business Profile complete, accurate and active.",
      "Answer common customer questions directly on service and location pages.",
      "Earn reviews that mention the specific services you want to be known for.",
    ],
    example: "Searching \"best HVAC company for emergency AC repair in Phoenix\" can return an AI Overview that names three companies and cites their service pages and review profiles.",
    faqs: [
      { q: "Can I opt in to AI Overviews?", a: "There is no separate opt-in. Any page that is indexed and eligible for a snippet in Google Search can be used as a source for AI Overviews." },
    ],
    sources: [S.googleAi, S.googleLocal],
    related: ["geo", "citation", "entity"],
  },
  {
    slug: "llm",
    term: "LLM (Large Language Model)",
    seoTitle: "What is an LLM? Large Language Models Explained",
    definition: "An LLM is an AI model trained on large amounts of text that can understand and generate language, such as the models behind ChatGPT, Gemini and Claude.",
    detail: "LLMs power the AI assistants customers now use to find businesses. They answer from what they learned in training and, increasingly, from live web search results that they read at the moment a question is asked.",
    whyItMatters: "Because LLMs combine training data with live search, a business needs both a strong long-term footprint on the web and pages that live search can find and read today. Blocking AI crawlers or hiding key facts in images makes you harder to recommend.",
    howTo: [
      "Allow AI search crawlers such as OAI-SearchBot, PerplexityBot and Claude-SearchBot in robots.txt.",
      "Put key facts in plain HTML text, not only in images or PDFs.",
      "Keep facts consistent so different sources agree about your business.",
    ],
    example: "When someone asks ChatGPT for a dealership with good lease deals, it may search the web, read dealer pages and review sites, and then summarize the two or three dealers the sources agree on.",
    faqs: [
      { q: "Do LLMs use live web data?", a: "Many do. ChatGPT, Perplexity, Gemini and Copilot can search the web while answering, which is why fresh, crawlable pages and listings matter." },
    ],
    sources: [S.openaiBots, S.geoPaper],
    related: ["geo", "entity", "llms-txt"],
  },
  {
    slug: "entity",
    term: "Entity",
    seoTitle: "What is an Entity in SEO and AI Search?",
    definition: "An entity is a distinct, identifiable thing, such as a business, person or place, that search engines and AI models recognize and connect facts to.",
    detail: "Consistent business details across the web help AI treat your business as one clear entity. Conflicting names, addresses or phone numbers split your signals and make AI less confident about recommending you.",
    whyItMatters: "AI engines cross-check facts before naming a business. The clearer and more consistent your entity is across your website, Google Business Profile, directories and social profiles, the more confidently AI can recommend you.",
    howTo: [
      "Use the exact same business name, address and phone everywhere.",
      "Add Organization or LocalBusiness structured data with sameAs links to your official profiles.",
      "Claim your listings on Google, Bing Places, Apple Business Connect and key industry directories.",
      "Write one clear description of what you do and reuse it consistently.",
    ],
    example: "A law firm listed as \"Smith Law\", \"Smith & Partners\" and \"Smith Injury Lawyers\" across different sites looks like three businesses to AI. Unifying the name consolidates its reputation into one entity.",
    faqs: [
      { q: "Does structured data create an entity?", a: "Structured data helps search engines and AI connect facts to your entity, but consistency across independent third-party sources is what builds confidence." },
    ],
    sources: [S.googleSchema, S.googleLocal],
    related: ["citation", "share-of-voice", "geo"],
  },
  {
    slug: "citation",
    term: "Citation",
    seoTitle: "What is a Citation in Local SEO and AI Answers?",
    definition: "A citation is a mention of a business, often its name, address and phone, on another website, or a source an AI engine references in its answer.",
    detail: "Both kinds of citation influence whether AI recommends you. Local citations confirm that your business is real and where it operates. AI citations are the links an engine shows as the sources for its answer.",
    whyItMatters: "AI engines lean on sources they trust. Being cited on reputable directories, local press and industry sites, and being the page an AI engine links to, both raise the odds that your business is named in the answer.",
    howTo: [
      "Audit your existing listings and fix any inconsistent details.",
      "Get listed on the directories and review sites that rank for your services.",
      "Pitch local press, associations and partners for genuine mentions.",
      "Find the pages AI already cites for your target prompts, and work to be included on them.",
    ],
    example: "If Perplexity cites a local \"best restaurants for date night\" roundup, getting featured in that roundup can put a restaurant into Perplexity's answer.",
    faqs: [
      { q: "Are backlinks and citations the same?", a: "Not exactly. A citation is any mention of your business details, linked or not. A backlink is a link to your site. Both help AI and search engines trust your business." },
    ],
    sources: [S.googleLocal, S.geoPaper],
    related: ["entity", "ai-overviews", "share-of-voice"],
  },
  {
    slug: "share-of-voice",
    term: "Share of AI voice",
    seoTitle: "What is Share of AI Voice? How to Measure It",
    definition: "Share of AI voice is the percentage of relevant AI answers in which a business is mentioned, compared with its competitors.",
    detail: "It's the core metric for measuring AI visibility over time. It is calculated by asking a set of real customer prompts across several AI engines and counting how often each business is named.",
    whyItMatters: "AI answers vary by engine, by wording and over time, so a single test is misleading. Share of AI voice turns many answers into one trend you can track, compare with competitors and tie back to the work you do.",
    howTo: [
      "List the 20 to 50 prompts your customers actually ask, by service and location.",
      "Run them across ChatGPT, Gemini, Perplexity, Claude, Copilot and Google AI Overviews.",
      "Record which businesses are named in each answer and in what position.",
      "Repeat monthly and watch the trend against your top competitors.",
    ],
    example: "If a dealership is named in 12 of 60 AI answers for its target prompts, its share of AI voice is 20%. A competitor named in 30 of those answers holds 50%.",
    faqs: [
      { q: "How often should share of AI voice be measured?", a: "Monthly is a good baseline. AI answers change often, so tracking the same prompt set on a regular schedule shows real movement instead of noise." },
    ],
    sources: [S.geoPaper],
    related: ["geo", "entity", "citation"],
  },
  {
    slug: "llms-txt",
    term: "llms.txt",
    seoTitle: "What is llms.txt? The AI Site Summary File Explained",
    definition: "llms.txt is a proposed standard file at a website's root that gives AI models a concise, markdown summary of the site and links to its key pages.",
    detail: "It helps AI tools understand a site quickly without crawling every page. The proposal also suggests offering clean markdown versions of important pages. Support varies by AI company, so it complements, rather than replaces, crawlable HTML and structured data.",
    whyItMatters: "AI agents and coding assistants increasingly read llms.txt to find a site's most important content. It costs little to publish and gives you control over how your business is summarized to tools that use it.",
    howTo: [
      "Create /llms.txt with your business name, a one-paragraph summary and sections of key links.",
      "Use the same one-sentence description you use everywhere else.",
      "Link to your most useful pages: services, locations, pricing approach, FAQs and guides.",
      "Optionally publish /llms-full.txt with fuller content for tools that want it.",
    ],
    example: "ROAR publishes its own file at roarvisibility.com/llms.txt, listing its features, industries, results and key pages in plain markdown.",
    faqs: [
      { q: "Does llms.txt improve Google rankings?", a: "No. Google does not use llms.txt for ranking. Its value is in helping AI tools and agents that do read it understand your site." },
    ],
    sources: [S.llmsTxt, S.openaiBots],
    related: ["aeo", "llm", "entity"],
  },
];

export const getTerm = (slug: string) => glossary.find((t) => t.slug === slug);
