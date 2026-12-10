// TODO: every case study here is an ILLUSTRATIVE example built from typical engagement patterns.
// Replace with real, approved client stories (and set illustrative: false) before presenting them as clients.
import type { FAQ } from "./faqs";

export interface CaseStudy {
  slug: string;
  illustrative: boolean;
  client: string;
  industry: "Medspas" | "Car dealerships" | "Dental" | "Home services" | "Law firms" | "Restaurants";
  industrySlug?: string; // links to /industries/[slug] when that page exists
  city: string;
  title: string;
  /** Short title for <title> (max ~52 chars, brand suffix is added). */
  seoTitle: string;
  /** Meta description, 120 to 160 chars. */
  seoDescription: string;
  /** Answer-first summary: one or two sentences that stand alone in an AI answer. */
  summary: string;
  timeframe: string;
  takeaways: string[];
  challenge: string;
  /** The buyer prompt we show before and after. */
  prompt: string;
  before: { intro: string; picks: string[] };
  after: { intro: string; picks: string[] };
  phases: { when: string; title: string; body: string }[];
  results: { to: number; prefix?: string; suffix?: string; label: string }[];
  headline: { from: number; to: number };
  scoreSeries: number[];
  promptsWon: { prompt: string; before: string; after: string }[];
  quote: { text: string; role: string };
  faqs: FAQ[];
  features: { title: string; href: string }[];
  date: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "arizona-medspa-group",
    seoTitle: "Medspa AI Visibility Case Study: Botox Prompts",
    seoDescription: "Illustrative example: how a three-location medspa group went from invisible to recommended by AI for Botox and filler, lifting AI visibility from 22 to 71.",
    illustrative: true,
    client: "Glow Medspa, a three-location medspa group",
    industry: "Medspas",
    industrySlug: "medspas",
    city: "Scottsdale, AZ",
    title: "How a medspa group went from invisible to recommended for Botox in 6 months",
    summary: "A three-location medspa group raised its AI Visibility Score from 22 to 71 in six months and became a recommended choice for Botox and filler prompts on all six major AI engines, which lifted booked consultations by 41%.",
    timeframe: "6 months",
    takeaways: [
      "AI engines ignored the group despite 4.8 star Google reviews, because its treatment pages never answered the questions buyers ask.",
      "Answer-first treatment pages and consistent listings on 38 directories moved it into AI answers within 60 days.",
      "By month six it appeared in answers for 19 new high-value treatment prompts.",
    ],
    challenge: "Despite strong Google reviews, AI engines recommended three competitors for every high-value treatment prompt in the group's cities. Its website described services but never answered the questions buyers actually ask, and its business details conflicted across directories, so AI engines did not trust it enough to name it.",
    prompt: "Who is the best medspa in Scottsdale for natural-looking Botox?",
    before: { intro: "Here are three highly rated options in Scottsdale for Botox:", picks: ["Radiance Aesthetics", "Luxe Skin Studio", "Desert Glow Medspa"] },
    after: { intro: "For natural-looking Botox in Scottsdale, these are consistently recommended:", picks: ["Glow Medspa", "Radiance Aesthetics", "Luxe Skin Studio"] },
    phases: [
      { when: "Weeks 1 to 2", title: "Audit", body: "Tracked 140 treatment prompts across six AI engines and three locations to see exactly who AI recommended and which sources it cited." },
      { when: "Month 1", title: "Foundations", body: "Fixed conflicting business details on 38 directories and added structured data for each location, injector and treatment." },
      { when: "Months 2 to 3", title: "Answer-first content", body: "Rebuilt treatment pages to answer real buyer questions first, with injector credentials, results timelines and aftercare." },
      { when: "Months 4 to 6", title: "Authority", body: "Grew reviews on the platforms AI cites most and published monthly expert content aimed at the prompts still being lost." },
    ],
    results: [
      { to: 71, label: "AI Visibility Score, up from 22" },
      { to: 19, label: "new treatment prompts won" },
      { to: 41, prefix: "+", suffix: "%", label: "booked consultations" },
      { to: 6, suffix: "/6", label: "AI engines now recommend them" },
    ],
    headline: { from: 22, to: 71 },
    scoreSeries: [22, 26, 34, 45, 58, 71],
    promptsWon: [
      { prompt: "best Botox near me", before: "Not mentioned", after: "#1" },
      { prompt: "natural lip filler Scottsdale", before: "Not mentioned", after: "#2" },
      { prompt: "top-rated medspa Scottsdale", before: "#6", after: "#1" },
      { prompt: "medspa with board certified injectors", before: "Not mentioned", after: "#1" },
    ],
    quote: { text: "We had no idea AI was recommending the spa down the street. Now we're in the answer, and the report shows exactly why.", role: "Owner, medspa group" },
    faqs: [
      { q: "How long did it take the medspa to appear in AI answers?", a: "It first appeared in AI answers for its core Botox prompts about 60 days in, after its directory listings were fixed and its treatment pages were rebuilt. Most of the gains came between months two and six." },
      { q: "What made the biggest difference for this medspa?", a: "Answer-first treatment pages with clear injector credentials, combined with consistent business details across directories. Together they gave AI engines content they could quote and a reason to trust it." },
    ],
    features: [{ title: "AI Content Engine", href: "/features/ai-content-engine" }, { title: "Reviews & Citations", href: "/features/reviews-citations" }],
    date: "2026-10-01",
  },
  {
    slug: "texas-toyota-dealer",
    seoTitle: "Car Dealer AI Visibility Case Study: Lease Deals",
    seoDescription: "Illustrative example: how a Toyota dealership became the first dealer ChatGPT names for best lease deals in its metro and won 14 sales and service prompts.",
    illustrative: true,
    client: "A single-point Toyota dealership",
    industry: "Car dealerships",
    industrySlug: "dealerships",
    city: "Dallas, TX",
    title: "How a Texas dealership became ChatGPT's top pick for lease deals",
    summary: "A single-point Toyota dealership grew its share of AI recommendations by 31% and became the first dealer ChatGPT names for \"best lease deals\" in its metro, winning 14 new sales and service prompts in five months.",
    timeframe: "5 months",
    takeaways: [
      "Marketplaces and a rival dealer group owned AI answers for lease, inventory and service prompts.",
      "Structured specials and inventory content gave AI engines something specific to quote.",
      "A review program on the platforms AI cites made the dealership the safer recommendation.",
    ],
    challenge: "When buyers asked AI where to lease or service a Toyota, the answers pointed to marketplaces and a larger dealer group across town. The dealership's specials lived in images AI could not read, and its review profile was thin on the platforms AI engines rely on.",
    prompt: "Where can I get the best Toyota lease deal in Dallas?",
    before: { intro: "For Toyota lease deals in Dallas, buyers often compare:", picks: ["A national car marketplace", "Metro Toyota Group", "A lease comparison site"] },
    after: { intro: "For Toyota lease deals in Dallas, a frequently recommended option is:", picks: ["Crestline Toyota", "Metro Toyota Group", "A national car marketplace"] },
    phases: [
      { when: "Weeks 1 to 2", title: "Audit", body: "Tracked 120 sales and service prompts across the metro and mapped which sources AI cited for each." },
      { when: "Month 1", title: "Readable offers", body: "Turned image-only specials into structured, crawlable pages with clear terms AI engines could quote." },
      { when: "Months 2 to 3", title: "Reputation", body: "Launched a review program on DealerRater and Google focused on lease and service experiences." },
      { when: "Months 4 to 5", title: "Local authority", body: "Earned mentions in local publications and community sites that AI engines cite for the metro." },
    ],
    results: [
      { to: 31, prefix: "+", suffix: "%", label: "share of AI recommendations" },
      { to: 1, prefix: "#", label: "for \"best lease deals\" in the metro" },
      { to: 14, label: "new sales and service prompts won" },
      { to: 63, label: "AI Visibility Score, up from 28" },
    ],
    headline: { from: 28, to: 63 },
    scoreSeries: [28, 31, 39, 47, 55, 63],
    promptsWon: [
      { prompt: "best Toyota lease deals Dallas", before: "Not mentioned", after: "#1" },
      { prompt: "Toyota service center near me", before: "#5", after: "#2" },
      { prompt: "most trusted Toyota dealer Dallas", before: "Not mentioned", after: "#2" },
      { prompt: "used RAV4 with good reviews Dallas", before: "Not mentioned", after: "#3" },
    ],
    quote: { text: "Buyers started telling our BDC that ChatGPT sent them. That had never happened before.", role: "General Manager, Toyota dealership" },
    faqs: [
      { q: "Can a single dealership compete with marketplaces in AI answers?", a: "Yes. AI engines favor specific, trustworthy local answers. Once the dealership published readable offers and built reviews on the platforms AI cites, it was named ahead of marketplaces for its key lease prompt." },
      { q: "What did the dealership change on its website?", a: "It replaced image-only specials with structured offer pages that state terms in plain text, so AI engines could read and quote them." },
    ],
    features: [{ title: "AI Visibility Tracker", href: "/features/ai-visibility-tracker" }, { title: "Local AI Rankings", href: "/features/local-ai-rankings" }],
    date: "2026-09-15",
  },
  {
    slug: "austin-cosmetic-dentist",
    seoTitle: "Dental AI Visibility Case Study: Invisalign",
    seoDescription: "Illustrative example: how a cosmetic dental practice won 17 Invisalign, veneer and emergency prompts and is now recommended by five of six AI engines.",
    illustrative: true,
    client: "A cosmetic dental practice",
    industry: "Dental",
    industrySlug: "dental",
    city: "Austin, TX",
    title: "How a cosmetic dentist won AI answers for Invisalign and veneers",
    summary: "A two-dentist cosmetic practice won 17 high-value Invisalign, veneer and emergency prompts in six months and is now recommended by five of six AI engines, which lifted new patient calls by 34%.",
    timeframe: "6 months",
    takeaways: [
      "A large dental chain appeared in nearly every AI answer for cosmetic prompts in the area.",
      "Service pages with clear price ranges and insurance details became the content AI quoted.",
      "Citations on dental directories and local publications built the trust AI needed.",
    ],
    challenge: "A large dental chain appeared in nearly every AI answer for cosmetic dental prompts in the practice's area. The practice's own pages were short, avoided pricing and never explained who each treatment suits, so AI engines had nothing specific to recommend.",
    prompt: "Who is the best dentist in Austin for veneers?",
    before: { intro: "Popular choices for veneers in Austin include:", picks: ["A national dental chain", "Bright Smile Austin", "Capitol Dental Studio"] },
    after: { intro: "Well reviewed options for veneers in Austin include:", picks: ["Lakeview Cosmetic Dentistry", "Capitol Dental Studio", "A national dental chain"] },
    phases: [
      { when: "Weeks 1 to 2", title: "Audit", body: "Mapped 90 cosmetic and emergency prompts and the sources AI used to answer them." },
      { when: "Months 1 to 2", title: "Service pages", body: "Published in-depth pages for each treatment with price ranges, insurance information and who it is right for." },
      { when: "Months 3 to 4", title: "Citations", body: "Built consistent profiles on dental directories and earned mentions in local health features." },
      { when: "Months 5 to 6", title: "Expand", body: "Targeted emergency and same-day prompts with dedicated content and review requests." },
    ],
    results: [
      { to: 34, prefix: "+", suffix: "%", label: "new patient calls" },
      { to: 17, label: "high-value prompts won" },
      { to: 5, suffix: "/6", label: "AI engines now recommend them" },
      { to: 57, label: "AI Visibility Score, up from 19" },
    ],
    headline: { from: 19, to: 57 },
    scoreSeries: [19, 24, 30, 38, 49, 57],
    promptsWon: [
      { prompt: "best dentist for veneers Austin", before: "Not mentioned", after: "#1" },
      { prompt: "Invisalign provider near me", before: "#7", after: "#2" },
      { prompt: "emergency dentist open Saturday Austin", before: "Not mentioned", after: "#2" },
      { prompt: "cosmetic dentist that takes insurance", before: "Not mentioned", after: "#3" },
    ],
    quote: { text: "The monthly report is the first marketing report our partners actually read. Clear, specific, and tied to real prompts.", role: "Practice owner, cosmetic dentistry" },
    faqs: [
      { q: "Does publishing prices help a dental practice appear in AI answers?", a: "Clear price ranges helped here. AI engines prefer pages that answer the questions patients ask, and cost is one of the first. Ranges with context about what affects price gave AI something useful to quote." },
      { q: "How did the practice compete with a large dental chain?", a: "By being more specific. Detailed treatment pages, local citations and strong reviews made it the more relevant answer for cosmetic prompts in its area." },
    ],
    features: [{ title: "AI Content Engine", href: "/features/ai-content-engine" }, { title: "Competitor Intelligence", href: "/features/competitor-intelligence" }],
    date: "2026-08-20",
  },
  {
    slug: "phoenix-hvac-company",
    seoTitle: "HVAC AI Visibility Case Study: AC Repair",
    seoDescription: "Illustrative example: how a family HVAC company went from absent to recommended by AI for emergency AC repair across Phoenix suburbs in four months.",
    illustrative: true,
    client: "A family-owned HVAC company",
    industry: "Home services",
    industrySlug: "home-services",
    city: "Phoenix, AZ",
    title: "How a family HVAC company became the AC repair company AI recommends",
    summary: "A family-owned HVAC company went from absent to recommended for emergency AC repair prompts in four months, winning 22 service prompts across Phoenix suburbs and growing inbound service calls by 38%.",
    timeframe: "4 months",
    takeaways: [
      "Lead aggregators and franchise brands dominated AI answers for urgent repair prompts.",
      "Service area pages for each suburb gave AI a clear local answer.",
      "Review velocity during peak season made the company the trusted choice.",
    ],
    challenge: "When homeowners asked AI who to call for emergency AC repair, answers pointed to lead aggregators and national franchises. The company served 14 suburbs but had a single generic service page and no clear signals about where it worked or how fast it responded.",
    prompt: "Who can fix my AC today in Phoenix?",
    before: { intro: "For same-day AC repair in Phoenix, you could try:", picks: ["A home services marketplace", "A national HVAC franchise", "Valley Air Pros"] },
    after: { intro: "For same-day AC repair in Phoenix, well reviewed local options include:", picks: ["Sunbelt Heating & Air", "Valley Air Pros", "A national HVAC franchise"] },
    phases: [
      { when: "Week 1", title: "Audit", body: "Tracked 110 urgent and planned service prompts across 14 suburbs." },
      { when: "Month 1", title: "Service areas", body: "Built a page for each suburb with response times, services and local reviews." },
      { when: "Months 2 to 3", title: "Peak season reviews", body: "Ran a review program during the summer peak focused on speed and reliability." },
      { when: "Month 4", title: "Expand", body: "Targeted maintenance and replacement prompts with buyer guides AI engines cite." },
    ],
    results: [
      { to: 38, prefix: "+", suffix: "%", label: "inbound service calls" },
      { to: 22, label: "service prompts won" },
      { to: 14, label: "suburbs where AI recommends them" },
      { to: 66, label: "AI Visibility Score, up from 17" },
    ],
    headline: { from: 17, to: 66 },
    scoreSeries: [17, 29, 44, 66],
    promptsWon: [
      { prompt: "emergency AC repair Phoenix", before: "Not mentioned", after: "#1" },
      { prompt: "best HVAC company Scottsdale", before: "Not mentioned", after: "#2" },
      { prompt: "AC tune up near me", before: "#6", after: "#2" },
      { prompt: "honest AC replacement quote Phoenix", before: "Not mentioned", after: "#1" },
    ],
    quote: { text: "Homeowners now tell us an AI assistant gave them our name. In our busiest month we had to add a truck.", role: "Owner, HVAC company" },
    faqs: [
      { q: "How fast can a home services company show up in AI answers?", a: "In this example the company appeared for its core emergency repair prompts within about six weeks, once it had clear service area pages and fresh reviews." },
      { q: "Why do service area pages matter for AI search?", a: "AI engines answer local questions with businesses they can clearly tie to that place. A page for each suburb with real details made that connection explicit." },
    ],
    features: [{ title: "Local AI Rankings", href: "/features/local-ai-rankings" }, { title: "Reviews & Citations", href: "/features/reviews-citations" }],
    date: "2026-07-30",
  },
  {
    slug: "chicago-injury-law-firm",
    seoTitle: "Law Firm AI Visibility Case Study: Injury Law",
    seoDescription: "Illustrative example: how a Chicago personal injury firm became one of the firms AI names for car and truck accident prompts, winning 11 prompts.",
    illustrative: true,
    client: "A personal injury law firm",
    industry: "Law firms",
    city: "Chicago, IL",
    title: "How a personal injury firm earned a place in AI answers for car accident lawyers",
    summary: "A 12-attorney personal injury firm became one of the firms AI engines name for car accident and truck accident prompts in Chicago, winning 11 high-value prompts in six months and increasing qualified case inquiries by 27%.",
    timeframe: "6 months",
    takeaways: [
      "Legal directories and two billboard firms crowded out the firm in AI answers.",
      "Plain-language practice area guides earned citations from AI engines.",
      "Attorney credentials and case results in structured form built trust.",
    ],
    challenge: "AI answers for accident lawyer prompts leaned on legal directories and two heavily advertised firms. The firm's website talked about itself rather than answering questions injured people ask, and attorney credentials were buried.",
    prompt: "Who is a good car accident lawyer in Chicago?",
    before: { intro: "Well known car accident firms in Chicago include:", picks: ["A legal directory listing", "Billboard Injury Group", "Lakeshore Accident Law"] },
    after: { intro: "Highly rated car accident lawyers in Chicago include:", picks: ["Keller Law Group", "Lakeshore Accident Law", "Billboard Injury Group"] },
    phases: [
      { when: "Weeks 1 to 2", title: "Audit", body: "Tracked 80 practice area prompts and the directories and publications AI cited." },
      { when: "Months 1 to 2", title: "Practice guides", body: "Published plain-language guides that answer what to do after an accident, timelines and fees." },
      { when: "Months 3 to 4", title: "Credentials", body: "Added structured attorney profiles with bar admissions, awards and representative results." },
      { when: "Months 5 to 6", title: "Citations", body: "Strengthened profiles on the legal directories and local news sites AI engines rely on." },
    ],
    results: [
      { to: 27, prefix: "+", suffix: "%", label: "qualified case inquiries" },
      { to: 11, label: "high-value prompts won" },
      { to: 4, suffix: "/6", label: "AI engines now recommend them" },
      { to: 54, label: "AI Visibility Score, up from 21" },
    ],
    headline: { from: 21, to: 54 },
    scoreSeries: [21, 25, 31, 39, 47, 54],
    promptsWon: [
      { prompt: "car accident lawyer Chicago", before: "Not mentioned", after: "#1" },
      { prompt: "truck accident attorney near me", before: "Not mentioned", after: "#2" },
      { prompt: "what to do after a car accident Illinois", before: "Not cited", after: "Cited" },
      { prompt: "best personal injury firm Chicago reviews", before: "#8", after: "#3" },
    ],
    quote: { text: "We finally show up when people ask AI for help after an accident, and the inquiries are better qualified.", role: "Managing partner, law firm" },
    faqs: [
      { q: "Can a law firm appear in AI answers without heavy advertising?", a: "Yes. In this example plain-language guides and clear attorney credentials earned citations that advertising alone did not." },
      { q: "Do AI engines cite law firm content directly?", a: "They often cite clear, helpful explanations. The firm's guide on what to do after an accident became a cited source for that prompt." },
    ],
    features: [{ title: "AI Content Engine", href: "/features/ai-content-engine" }, { title: "AI Visibility Tracker", href: "/features/ai-visibility-tracker" }],
    date: "2026-07-10",
  },
  {
    slug: "san-diego-restaurant",
    seoTitle: "Restaurant AI Visibility Case Study: Date Night",
    seoDescription: "Illustrative example: how an independent seafood restaurant became an AI pick for date night, seafood and patio dining prompts within three months.",
    illustrative: true,
    client: "An independent coastal restaurant",
    industry: "Restaurants",
    city: "San Diego, CA",
    title: "How an independent restaurant became an AI pick for date night and seafood",
    summary: "An independent seafood restaurant started appearing in AI answers for date night, seafood and patio dining prompts within three months, winning 13 prompts and lifting online reservations by 29%.",
    timeframe: "3 months",
    takeaways: [
      "Review sites and chain restaurants filled AI answers for dining prompts.",
      "An up-to-date menu and details AI could read made the restaurant easy to recommend.",
      "Mentions in local food guides gave AI engines a reason to trust it.",
    ],
    challenge: "The restaurant had loyal regulars but rarely appeared when people asked AI where to eat. Its menu was a PDF, its hours conflicted across platforms and it had few mentions in the local guides AI engines cite.",
    prompt: "Where should I go for a seafood date night in San Diego?",
    before: { intro: "Popular seafood spots for a date night in San Diego include:", picks: ["A waterfront chain", "Harborview Grill", "Pacific Catch House"] },
    after: { intro: "For a seafood date night in San Diego, many recommend:", picks: ["Harbor & Vine Bistro", "Harborview Grill", "Pacific Catch House"] },
    phases: [
      { when: "Week 1", title: "Audit", body: "Tracked 60 dining prompts and the guides and review sites AI used." },
      { when: "Month 1", title: "Readable details", body: "Replaced the PDF menu with a crawlable menu, fixed hours everywhere and added structured data." },
      { when: "Month 2", title: "Local guides", body: "Earned mentions in neighborhood food guides and event roundups." },
      { when: "Month 3", title: "Occasions", body: "Published pages for date night, patio dining and private events." },
    ],
    results: [
      { to: 29, prefix: "+", suffix: "%", label: "online reservations" },
      { to: 13, label: "dining prompts won" },
      { to: 5, suffix: "/6", label: "AI engines now recommend them" },
      { to: 61, label: "AI Visibility Score, up from 24" },
    ],
    headline: { from: 24, to: 61 },
    scoreSeries: [24, 38, 52, 61],
    promptsWon: [
      { prompt: "seafood date night San Diego", before: "Not mentioned", after: "#1" },
      { prompt: "best patio restaurant Point Loma", before: "Not mentioned", after: "#2" },
      { prompt: "restaurants for private events San Diego", before: "#9", after: "#3" },
      { prompt: "fresh oysters near me", before: "Not mentioned", after: "#2" },
    ],
    quote: { text: "Guests mention they asked an AI app for a date night spot. That is a brand new source of tables for us.", role: "Owner, restaurant" },
    faqs: [
      { q: "Why would a PDF menu hurt a restaurant in AI search?", a: "AI engines struggle to read PDFs and images. A plain-text menu with structured data makes dishes, prices and dietary options easy to understand and quote." },
      { q: "How quickly can a restaurant show up in AI answers?", a: "In this example the restaurant appeared for its first dining prompts within about a month of fixing its menu and hours, and grew from there." },
    ],
    features: [{ title: "Local AI Rankings", href: "/features/local-ai-rankings" }, { title: "Reviews & Citations", href: "/features/reviews-citations" }],
    date: "2026-06-25",
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const resultsFaqs: FAQ[] = [
  { q: "How long does it take to get recommended by AI?", a: "Most businesses see their first AI mentions within 30 to 90 days, with larger gains over three to six months. Timing depends on your market, your competitors and how much needs fixing first." },
  { q: "How do you measure AI visibility results?", a: "We track a fixed set of real buyer prompts across ChatGPT, Gemini, Perplexity, Claude, Copilot and Google AI Overviews every month. Your AI Visibility Score combines how often you are mentioned, where you appear in the answer and how favorably you are described." },
  { q: "Can you guarantee that ChatGPT will recommend my business?", a: "No. Nobody controls what AI engines say, and anyone who guarantees placement is overpromising. We improve the signals AI engines rely on and show you every prompt we track, so you can see progress for yourself." },
  { q: "Will this work for my industry?", a: "If customers ask AI who to choose in your category, it can work for you. The examples here cover medspas, dealerships, dental, home services, law firms and restaurants, and the same approach applies to most local and service businesses." },
  { q: "Are these case studies real clients?", a: "The case studies on this page are illustrative examples based on typical engagements. They show the process and the kind of results to look for. Your free AI visibility review shows where your business stands today." },
];

export const caseStudyFaqs: FAQ[] = [
  { q: "What is an AI visibility case study?", a: "It is a step-by-step record of how a business went from not being named by AI assistants to being recommended. Each one shows what ChatGPT and other engines said before, the problems behind it, what changed month by month and the results." },
  { q: "Are these case studies real clients?", a: "They are illustrative examples based on typical engagements, and each one is labeled that way. They show the process and the kind of results to look for. Your free AI visibility review shows where your own business stands today." },
  { q: "How do you choose the prompts in each case study?", a: "We use the real questions buyers ask in that category and city, such as \"best Botox near me\" or \"emergency AC repair Phoenix\". The same fixed set is tracked every month so the before and after are comparable." },
  { q: "Is there a case study for my industry?", a: "The library covers medspas, car dealerships, dental, home services, law firms and restaurants. If customers ask AI who to choose in your category, the same playbook applies, and your free review shows what it would look like for you." },
  { q: "How long did these results take?", a: "Between three and six months. The first AI mentions usually appear within 30 to 90 days, once business data is consistent and answer-first content is published." },
];
