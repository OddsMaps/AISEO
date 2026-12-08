// TODO: every case study here is an illustrative placeholder. Replace with real, approved client stories.
export interface CaseStudy {
  slug: string;
  client: string;
  industry: "Car Dealerships" | "Medspas" | "Dental" | "Plastic Surgery";
  title: string;
  summary: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  scoreSeries: number[];
  quote: { text: string; name: string; role: string };
  date: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "arizona-medspa-group",
    client: "Multi-location medspa group (placeholder)",
    industry: "Medspas",
    title: "How a medspa group went from invisible to recommended for Botox in 6 months",
    summary: "AI Visibility Score from 22 to 71, with 19 new treatment prompts won across three locations.",
    challenge: "Despite strong Google reviews, AI engines recommended three competitors for every high-value treatment prompt in the group's cities.",
    approach: ["Audited 140 treatment prompts across six AI engines and three locations", "Rebuilt treatment pages in answer-first format with injector credentials", "Fixed inconsistent listings on 38 directories and grew reviews on RealSelf", "Published monthly expert content targeting lost prompts"],
    results: [{ value: "22 → 71", label: "AI Visibility Score" }, { value: "19", label: "new prompts won" }, { value: "+41%", label: "booked consultations" }],
    scoreSeries: [22, 26, 34, 45, 58, 71],
    quote: { text: "We had no idea AI was recommending the spa down the street. Now we're in the answer.", name: "Placeholder Name", role: "Owner" },
    date: "2026-10-01",
  },
  {
    slug: "texas-toyota-dealer",
    client: "Single-point Toyota dealership (placeholder)",
    industry: "Car Dealerships",
    title: "How a Texas dealership became ChatGPT's top pick for lease deals",
    summary: "Share of AI voice up 31% and the #1 mention for \"best lease deals\" in its metro.",
    challenge: "Marketplaces and a rival dealer group dominated AI answers for lease, inventory and service prompts.",
    approach: ["Tracked 120 sales and service prompts in the metro", "Added structured inventory and specials content AI could quote", "Launched a review program on DealerRater and Google", "Earned local press mentions AI engines cite"],
    results: [{ value: "+31%", label: "AI share of voice" }, { value: "#1", label: "for \"best lease deals\" in metro" }, { value: "14", label: "new prompts won" }],
    scoreSeries: [28, 31, 39, 47, 55, 63],
    quote: { text: "Buyers started telling our BDC that ChatGPT sent them.", name: "Placeholder Name", role: "General Manager" },
    date: "2026-09-15",
  },
  {
    slug: "austin-cosmetic-dentist",
    client: "Cosmetic dental practice (placeholder)",
    industry: "Dental",
    title: "How a cosmetic dentist won AI answers for Invisalign and veneers",
    summary: "New patient calls up 34% after winning 17 high-value prompts.",
    challenge: "A large DSO appeared in nearly every AI answer for cosmetic dental prompts in the practice's area.",
    approach: ["Mapped 90 cosmetic and emergency prompts", "Published service pages with clear pricing ranges and insurance info", "Built citations on dental directories and local publications"],
    results: [{ value: "+34%", label: "new patient calls" }, { value: "17", label: "prompts won" }, { value: "5/6", label: "engines now recommend them" }],
    scoreSeries: [19, 24, 30, 38, 49, 57],
    quote: { text: "The monthly report is the first marketing report our partners actually read.", name: "Placeholder Name", role: "Practice Owner" },
    date: "2026-08-20",
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
