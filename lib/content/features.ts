import type { FAQ } from "./faqs";

export interface Feature {
  slug: string;
  title: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  answer: string; // 40-60 word answer-first summary
  problem: string;
  solution: string;
  benefits: { title: string; body: string }[];
  stat: { value: string; label: string };
  faqs: FAQ[];
  icon: "Gauge" | "BarChart3" | "PenLine" | "Star" | "MapPin" | "LineChart";
}

// TODO: stats are placeholders until real client data exists.
export const features: Feature[] = [
  {
    slug: "ai-visibility-tracker",
    title: "AI Visibility Tracker",
    short: "See where you show up across ChatGPT, Gemini, Perplexity, Claude, Copilot and AI Overviews.",
    metaTitle: "AI Visibility Tracker: See If ChatGPT Recommends You",
    metaDescription: "Track how ChatGPT, Gemini, Perplexity and Google AI talk about your business, prompt by prompt. Get your free AI visibility review today.",
    h1: "Track whether AI recommends your business",
    answer: "The AI Visibility Tracker checks the real questions your customers ask across six AI engines and records whether your business is mentioned, where it ranks in the answer, and who is named instead. You get one score, updated continuously, plus the prompt-level detail behind it.",
    problem: "You can't improve what you can't see. AI answers change daily, differ by engine and location, and never show up in Google Search Console.",
    solution: "We run hundreds of buyer prompts for your market on a schedule, from your customers' locations, and turn the answers into a clear visibility score and trend.",
    benefits: [
      { title: "One score across six engines", body: "A single AI Visibility Score from 0 to 100, with a breakdown for each engine so you know where to focus." },
      { title: "Prompt-level detail", body: "See every question you win or lose, the exact answer AI gave, and the businesses it named." },
      { title: "Location-aware", body: "Prompts run as if from your customers' neighborhoods, because \"near me\" answers change by location." },
      { title: "Alerts when answers change", body: "Get notified when a competitor replaces you, or when you break into a new answer." },
    ],
    stat: { value: "100+", label: "buyer prompts tracked per location" },
    faqs: [
      { q: "How often is visibility updated?", a: "Core prompts are checked weekly, and high-priority prompts more often. Your dashboard always shows the latest run and the trend." },
      { q: "Can I add my own prompts?", a: "Yes. We start with prompts researched for your industry and market, and you can add any question your customers ask." },
      { q: "Do you track Google AI Overviews?", a: "Yes. AI Overviews are tracked alongside ChatGPT, Gemini, Perplexity, Claude and Copilot." },
    ],
    icon: "Gauge",
  },
  {
    slug: "competitor-intelligence",
    title: "Competitor Intelligence",
    short: "Know exactly who AI recommends instead of you, and why.",
    metaTitle: "AI Competitor Intelligence: Who AI Recommends Instead",
    metaDescription: "See which competitors ChatGPT and Google AI recommend instead of you, and the sources behind it. Book a free AI visibility review.",
    h1: "See who AI recommends instead of you, and why",
    answer: "Competitor Intelligence shows which businesses AI engines recommend for your most valuable prompts, how often, and the sources they're drawing from, such as review sites, directories and articles. It turns \"why them?\" into a concrete list of gaps you can close.",
    problem: "Most businesses don't know which competitor AI is sending their customers to, let alone why.",
    solution: "We map share of AI voice across your market and reverse-engineer the signals behind every competitor recommendation.",
    benefits: [
      { title: "Share of AI voice", body: "Your share of recommendations versus each competitor, by engine and over time." },
      { title: "The \"why\" behind each mention", body: "The reviews, listings and articles AI cites when it recommends a competitor." },
      { title: "Gap analysis", body: "A prioritized list of the sources and topics where competitors beat you." },
      { title: "Competitor alerts", body: "Know the moment a new competitor starts showing up in your answers." },
    ],
    stat: { value: "3", label: "businesses named in a typical AI answer" },
    faqs: [
      { q: "How many competitors can you track?", a: "We track every business that appears in your prompts, and highlight the ones that matter most." },
      { q: "Can you see why a competitor ranks?", a: "We show the sources AI engines cite or rely on, which usually explains most of the difference." },
    ],
    icon: "BarChart3",
  },
  {
    slug: "ai-content-engine",
    title: "AI Content Engine",
    short: "Content built to be found, trusted and quoted by AI.",
    metaTitle: "AI Content Engine: Content Built to Be Quoted by AI",
    metaDescription: "Answer-first pages, FAQs and comparisons written so ChatGPT and Google AI can quote your business. Get your free AI visibility review.",
    h1: "Content that AI engines want to quote",
    answer: "The AI Content Engine produces answer-first pages, FAQs, comparison tables and service pages written for how AI engines read the web. Each piece targets real buyer prompts, states facts clearly, and is structured so AI can extract and cite it.",
    problem: "Most business websites are written for people skimming, not for AI models deciding who to recommend.",
    solution: "We publish content each month that answers your customers' real questions in a format AI can confidently quote.",
    benefits: [
      { title: "Answer-first format", body: "Direct answers up top, supporting detail below, exactly how AI engines extract information." },
      { title: "Built on real prompts", body: "Every page targets prompts we've seen AI answer for your market." },
      { title: "Structured data included", body: "Schema markup ships with every page so AI understands what it's reading." },
      { title: "Your voice, reviewed by you", body: "Nothing publishes without your approval." },
    ],
    stat: { value: "4–8", label: "AI-ready pieces published monthly" },
    faqs: [
      { q: "Is the content written by AI?", a: "Our strategists use AI tools for research, but every piece is planned, edited and fact-checked by people, and approved by you." },
      { q: "Where is the content published?", a: "On your website, and where it helps, on third-party sites AI engines trust." },
    ],
    icon: "PenLine",
  },
  {
    slug: "reviews-citations",
    title: "Reviews & Citations",
    short: "Strengthen the reviews and sources AI trusts.",
    metaTitle: "Reviews & Citations for AI Search Visibility",
    metaDescription: "Build the reviews, listings and citations ChatGPT and Google AI rely on to recommend local businesses. Book your free AI visibility review.",
    h1: "Build the reviews and citations AI relies on",
    answer: "AI engines lean heavily on reviews, directory listings and third-party mentions to decide which local businesses to recommend. Reviews & Citations finds the sources that matter in your industry, fixes inconsistent listings, and grows the reviews and mentions AI looks for.",
    problem: "Inconsistent listings and thin reviews on the sites AI trusts quietly push you out of answers.",
    solution: "We audit, fix and grow your presence on the exact sources AI cites for your industry and city.",
    benefits: [
      { title: "Citation audit", body: "Every listing that matters, checked for accuracy and consistency." },
      { title: "Review growth program", body: "A compliant system to earn more reviews on the platforms AI reads." },
      { title: "Industry directories", body: "From RealSelf to DealerRater, we cover the sources specific to your vertical." },
      { title: "Unlinked mention outreach", body: "Earn mentions in local press and community sources AI cites." },
    ],
    stat: { value: "60+", label: "sources audited per location" },
    faqs: [
      { q: "Do you write fake reviews?", a: "Never. We only help you earn genuine reviews from real customers, in line with each platform's rules." },
      { q: "Which sources matter most?", a: "It depends on your industry and city. Your audit shows the sources AI actually uses for your prompts." },
    ],
    icon: "Star",
  },
  {
    slug: "local-ai-rankings",
    title: "Local AI Rankings",
    short: "Win the \"near me\" prompts in every market you serve.",
    metaTitle: "Local AI Rankings: Win \"Near Me\" Prompts in AI Search",
    metaDescription: "Get recommended for \"near me\" questions in ChatGPT, Gemini and Google AI Overviews in every location you serve. Free AI visibility review.",
    h1: "Win the \"near me\" questions in your market",
    answer: "Local AI Rankings tracks and improves how AI engines answer location-based questions, such as \"best Botox near me\" or \"Toyota dealer in Dallas\", for each of your locations. It combines local entity data, reviews and location pages so AI connects your business to the places you serve.",
    problem: "\"Near me\" answers change street by street, and multi-location businesses often win in one city and vanish in the next.",
    solution: "We track every location separately and strengthen the local signals AI uses for each one.",
    benefits: [
      { title: "Per-location tracking", body: "A visibility score for every location, not just a brand average." },
      { title: "Local entity optimization", body: "Consistent name, address and phone data that AI can trust." },
      { title: "Genuinely unique location pages", body: "Local content with real market detail, never thin doorway pages." },
      { title: "Market heatmaps", body: "See where you're winning and losing across your footprint." },
    ],
    stat: { value: "Every", label: "location tracked separately" },
    faqs: [
      { q: "Does this work for dealer groups?", a: "Yes. Each rooftop gets its own tracking, and the group gets a combined view." },
      { q: "Do you create city pages?", a: "Only when they can carry genuinely unique local content. Thin, mass-produced pages hurt more than they help." },
    ],
    icon: "MapPin",
  },
  {
    slug: "reporting",
    title: "Executive Reporting",
    short: "Clear monthly reports for owners and GMs.",
    metaTitle: "AI Visibility Reporting for Owners and GMs",
    metaDescription: "Plain-English monthly reports showing how your AI visibility, prompts won and competitors changed. Get your free AI visibility review.",
    h1: "Reports that owners and GMs actually read",
    answer: "Executive Reporting delivers a plain-English monthly report showing your AI Visibility Score, prompts won and lost, competitor movement and what we did about it. It's built for owners and GMs who want the result in two minutes, with detail available underneath.",
    problem: "Marketing reports are usually long, jargon-heavy, and disconnected from business outcomes.",
    solution: "One page up front with the score, the wins and next steps, plus a live dashboard for anyone who wants to dig in.",
    benefits: [
      { title: "Two-minute summary", body: "Score, wins, losses and next steps on the first page." },
      { title: "Live dashboard", body: "Always-on access for your team, with every prompt and answer." },
      { title: "Multi-location rollups", body: "Group, region and location views for multi-site businesses." },
      { title: "Monthly strategy call", body: "Walk through results with your strategist." },
    ],
    stat: { value: "2 min", label: "to read the monthly summary" },
    faqs: [
      { q: "Can I share reports with partners?", a: "Yes. Reports export to PDF and dashboards can be shared with your team." },
      { q: "Do agencies get white-label reports?", a: "Yes, through our Agency Partner program." },
    ],
    icon: "LineChart",
  },
];

export const getFeature = (slug: string) => features.find((f) => f.slug === slug);
