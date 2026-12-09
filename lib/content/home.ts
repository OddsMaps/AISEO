/**
 * Homepage content. Every stat, logo, testimonial and result here is a
 * PLACEHOLDER. TODO: replace with real client data before launch.
 */

export const trustStats = [
  { value: 2.4, decimals: 1, suffix: "M+", label: "AI prompts tracked" },
  { value: 38, suffix: "%", label: "average visibility lift" },
  { value: 500, suffix: "+", label: "businesses" },
];

// TODO: replace with real client logos (SVG). Text wordmarks for now.
export const clientLogos = ["Northgate Motors", "Lumière Medspa", "Harbor & Vine Bistro", "Summit Auto Group", "Aura Aesthetics", "Crestline Toyota", "Keller Law Group", "Velvet Skin Bar"];

export const shiftStats = [
  // TODO: cite real sources with links before launch
  { value: "1 in 3", label: "consumers now use AI assistants to research local services", source: "TODO: source" },
  { value: "60%+", label: "of Google searches show an AI-generated answer for some query types", source: "TODO: source" },
  { value: "3", label: "businesses is all an AI answer usually names. Everyone else is invisible", source: "ROAR research, 2026" },
];

export const howItWorks = [
  { title: "Scan", body: "We audit 100+ real buyer prompts across 6 AI engines to see exactly where you show up, and where competitors do instead." },
  { title: "Strategy", body: "You get a custom roadmap for your market: the prompts to win, the sources AI trusts, and what to fix first." },
  { title: "Optimize", body: "We fix what AI looks at: content, entities, reviews, citations, listings and technical signals." },
  { title: "Track & grow", body: "Monthly reporting shows your visibility climbing, prompt by prompt, with ongoing optimization." },
];

export const industriesHome = [
  {
    slug: "dealerships",
    title: "Dealerships",
    body: "Get recommended when buyers ask AI where to lease, buy or service.",
    prompts: ["best lease deals in Dallas", "most trusted Toyota dealer near me", "where to buy a used truck with good reviews"],
  },
  {
    slug: "medspas",
    title: "Medspas & Aesthetics",
    body: "Be the name AI gives when clients ask who to trust with their face.",
    prompts: ["best Botox near me", "top-rated medspa for lip filler", "who does the best laser hair removal"],
  },
  {
    slug: "dental",
    title: "Dental & Cosmetic",
    body: "Fill chairs from patients asking AI for a dentist they can trust.",
    prompts: ["best cosmetic dentist near me", "Invisalign provider with good reviews", "emergency dentist open today"],
  },
];

export const featuredCase = {
  // TODO: real case study
  client: "Multi-location medspa group, Arizona",
  curve: [22, 26, 35, 47, 60, 71],
  before: 22,
  after: 71,
  metrics: [
    { to: 223, prefix: "+", suffix: "%", label: "AI visibility score", spark: [8, 10, 14, 22, 31, 40] },
    { to: 19, prefix: "", suffix: "", label: "new prompts where they're recommended", spark: [1, 3, 6, 10, 15, 19] },
    { to: 41, prefix: "+", suffix: "%", label: "booked consultations", spark: [10, 12, 15, 19, 24, 30] },
  ],
};

export const testimonials = [
  // TODO: replace with real, attributed testimonials
  { name: "Placeholder Name", role: "Owner", business: "Example Medspa", rating: 5, quote: "We had no idea AI was recommending the spa down the street. Now we're in the answer, and the report shows exactly why." },
  { name: "Placeholder Name", role: "General Manager", business: "Example Motors", rating: 5, quote: "Customers started telling us ChatGPT sent them. Within a few months we were the dealer it named first for lease deals in our city." },
  { name: "Placeholder Name", role: "Marketing Director", business: "Example Dental Group", rating: 5, quote: "The monthly report is the first marketing report our partners actually read. Clear, specific, and tied to real prompts." },
];

export const engagements = [
  {
    title: "Single Location",
    body: "For single-location businesses that want to own their local AI answers.",
    items: ["Full AI visibility audit", "Custom prompt strategy", "Monthly AI-ready content", "Reviews & citations program", "Monthly reporting"],
  },
  {
    title: "Multi-Location & Groups",
    body: "For multi-location brands that need visibility in every market.",
    items: ["Everything in Single Location", "Per-location tracking", "Group-level dashboard", "Competitor alerts by market", "Dedicated strategist"],
    featured: true,
  },
  {
    title: "Agency Partner",
    body: "For agencies that want to sell AI visibility under their own brand.",
    items: ["White-label dashboard", "White-label reports", "Fulfillment handled by us", "Partner enablement", "Priority support"],
  },
];

export const comparisonRows: { label: string; us: boolean; them: boolean | "partial" }[] = [
  { label: "Tracks ChatGPT, Gemini, Perplexity & AI Overviews", us: true, them: false },
  { label: "Playbooks tailored to your industry and market", us: true, them: "partial" },
  { label: "Live visibility dashboard", us: true, them: false },
  { label: "Monthly content written to be quoted by AI", us: true, them: false },
  { label: "Competitor alerts when AI changes its answer", us: true, them: false },
  { label: "Traditional Google rankings reporting", us: true, them: true },
];
