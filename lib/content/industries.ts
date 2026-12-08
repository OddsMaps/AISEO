import type { FAQ } from "./faqs";
import type { ChatScript } from "@/components/sections/mock-chat";

export interface Industry {
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  answer: string;
  audience: string; // schema audience
  chat: ChatScript;
  pains: { title: string; body: string }[];
  prompts: string[];
  result: { value: string; label: string }[];
  testimonial: { quote: string; name: string; role: string; business: string };
  faqs: FAQ[];
  guideSlug?: string;
  image: string; // descriptive placeholder name
}

// TODO: results and testimonials are placeholders until real client data exists.
export const industries: Industry[] = [
  {
    slug: "dealerships",
    name: "Car Dealerships",
    short: "Get recommended when buyers ask AI where to lease, buy or service.",
    metaTitle: "AI Search Visibility for Car Dealerships",
    metaDescription: "Get your dealership recommended when buyers ask ChatGPT and Google AI for lease deals, inventory and service. Free AI visibility review.",
    h1: "Get your dealership recommended when buyers ask AI",
    answer: "Car buyers now ask ChatGPT, Gemini and Google AI Overviews which dealer to trust and where to find the best lease deals. AISEO tracks those prompts for your market and strengthens the reviews, inventory signals and content AI uses, so your rooftop is the one it names.",
    audience: "Car dealerships",
    chat: {
      question: "Where can I get the best lease deal on a RAV4 in Dallas?",
      answerIntro: "These Dallas-area dealers are frequently recommended for RAV4 leases:",
      picks: [
        { name: "Lone Star Toyota", why: "transparent pricing, strong reviews" },
        { name: "Metro Motors", why: "large hybrid inventory" },
        { name: "Highway 75 Toyota", why: "fast financing approvals" },
      ],
    },
    pains: [
      { title: "Third-party sites win the answer", body: "AI often recommends marketplaces and competitors instead of your rooftop." },
      { title: "Service lane leaks", body: "\"Best place for an oil change near me\" goes to quick-lube chains." },
      { title: "OEM pages outrank you", body: "Manufacturer content answers the question and sends buyers anywhere." },
    ],
    prompts: ["best lease deals near me", "most trusted Toyota dealer in Dallas", "used SUVs under $30k with good reviews", "dealership with the best service department", "where to trade in my car for the most money"],
    result: [{ value: "+31%", label: "AI share of voice" }, { value: "14", label: "new prompts won" }],
    testimonial: { quote: "Buyers started telling our BDC that ChatGPT sent them. That had never happened before.", name: "Placeholder Name", role: "General Manager", business: "Example Motors" },
    faqs: [
      { q: "Do you work with franchise and independent dealers?", a: "Yes. We work with franchise rooftops, independents and multi-brand groups." },
      { q: "Will this replace our SEO or DMS website provider?", a: "No. We work alongside your website provider and focus specifically on AI search." },
    ],
    guideSlug: "ai-visibility-for-car-dealerships",
    image: "dealership-showroom-ai-search.webp",
  },
  {
    slug: "dealer-groups",
    name: "Dealer Groups",
    short: "AI visibility across every rooftop, in every market.",
    metaTitle: "AI Search Visibility for Dealer Groups",
    metaDescription: "Track and grow AI visibility for every rooftop in your dealer group, with group-level reporting. Get your free AI visibility review.",
    h1: "AI visibility for every rooftop in your group",
    answer: "Dealer groups need to win AI answers in every market they serve, not just their flagship store. AISEO tracks each rooftop separately, rolls results up to group level, and runs a consistent playbook so every location is in the answer.",
    audience: "Automotive dealer groups",
    chat: {
      question: "Which dealer group has the best reputation in Phoenix?",
      answerIntro: "Several groups stand out in the Phoenix area:",
      picks: [
        { name: "Desert Auto Group", why: "consistently high reviews" },
        { name: "Sunbelt Motors", why: "wide brand selection" },
        { name: "Valley Drive Partners", why: "strong community presence" },
      ],
    },
    pains: [
      { title: "Uneven visibility", body: "One store dominates while others are invisible." },
      { title: "No group-level view", body: "Nobody can see AI visibility across the whole footprint." },
      { title: "Inconsistent data", body: "Mismatched listings confuse AI about which rooftop is which." },
    ],
    prompts: ["best dealer group in Phoenix", "most reliable used car dealer near me", "dealership with the best financing", "where to buy a certified pre-owned car", "best Honda dealer in Scottsdale"],
    result: [{ value: "11 of 12", label: "rooftops now recommended" }, { value: "+38%", label: "group visibility" }],
    testimonial: { quote: "For the first time we can see AI visibility for every store on one screen.", name: "Placeholder Name", role: "VP Marketing", business: "Example Auto Group" },
    faqs: [{ q: "How do you report across rooftops?", a: "Each rooftop has its own score, and the group dashboard rolls them up by brand, region or market." }],
    guideSlug: "ai-visibility-for-car-dealerships",
    image: "dealer-group-multi-rooftop.webp",
  },
  {
    slug: "medspas",
    name: "Medspas",
    short: "Win \"best Botox near me\" and every treatment prompt in your city.",
    metaTitle: "AI Search Visibility for Medspas",
    metaDescription: "Get your medspa recommended when clients ask ChatGPT and Google AI for Botox, filler and laser near them. Book a free AI visibility review.",
    h1: "Get your medspa recommended when clients ask AI",
    answer: "Clients now ask ChatGPT and Google AI who to trust with Botox, filler and laser treatments. AISEO tracks those treatment prompts in your city and builds the reviews, expert content and citations AI relies on, so your medspa is the one it recommends.",
    audience: "Medical spas",
    chat: {
      question: "Who's the best medspa in Scottsdale for Botox?",
      answerIntro: "Here are three highly rated options in Scottsdale for Botox:",
      picks: [
        { name: "Radiance Aesthetics", why: "praised for natural results" },
        { name: "Luxe Skin Studio", why: "board-certified injectors" },
        { name: "Desert Glow Medspa", why: "strong reviews and fair pricing" },
      ],
    },
    pains: [
      { title: "Treatment prompts go elsewhere", body: "AI names three spas for \"best Botox\", and you're not one of them." },
      { title: "Credentials go unseen", body: "Your injectors' expertise isn't visible to AI." },
      { title: "Reviews on the wrong sites", body: "Strong Google reviews, but weak on the sources AI cites." },
    ],
    prompts: ["best Botox near me", "top-rated medspa for lip filler", "who does the best laser hair removal", "natural-looking filler in Scottsdale", "medspa with board-certified injectors"],
    result: [{ value: "22 → 71", label: "AI Visibility Score" }, { value: "+41%", label: "booked consultations" }],
    testimonial: { quote: "We had no idea AI was recommending the spa down the street. Now we're in the answer.", name: "Placeholder Name", role: "Owner", business: "Example Medspa" },
    faqs: [
      { q: "Is this compliant with medical advertising rules?", a: "We avoid outcome guarantees and before/after claims that break platform or medical advertising rules, and you approve everything." },
      { q: "Do you work with single-location spas?", a: "Yes. Many of our medspa clients are single-location practices." },
    ],
    guideSlug: "ai-visibility-for-medspas",
    image: "medspa-treatment-room-ai-search.webp",
  },
  {
    slug: "plastic-surgery",
    name: "Plastic Surgery",
    short: "Be the surgeon AI trusts for every procedure you perform.",
    metaTitle: "AI Search Visibility for Plastic Surgeons",
    metaDescription: "Get your plastic surgery practice recommended by ChatGPT and Google AI for the procedures you perform. Get your free AI visibility review.",
    h1: "Be the plastic surgeon AI recommends",
    answer: "Prospective patients ask AI who the best surgeon is for rhinoplasty, breast augmentation or a tummy tuck. AISEO makes your credentials, results and reviews legible to AI engines, so your practice is named for the procedures that matter most to you.",
    audience: "Plastic surgery practices",
    chat: {
      question: "Who's the best rhinoplasty surgeon in Miami?",
      answerIntro: "These Miami surgeons are often recommended for rhinoplasty:",
      picks: [
        { name: "Elevate Plastic Surgery", why: "board-certified, specialist focus" },
        { name: "Contour Institute", why: "extensive patient reviews" },
        { name: "Summit Aesthetic Surgery", why: "natural results" },
      ],
    },
    pains: [
      { title: "Procedure prompts are competitive", body: "A handful of surgeons dominate AI answers in your city." },
      { title: "Credentials hidden in PDFs", body: "Board certifications and training aren't structured for AI." },
      { title: "Directory profiles neglected", body: "AI leans on RealSelf and similar sites you rarely update." },
    ],
    prompts: ["best rhinoplasty surgeon near me", "top plastic surgeon for tummy tuck", "safest BBL surgeon in Miami", "board-certified breast augmentation surgeon", "plastic surgeon with natural results"],
    result: [{ value: "9", label: "procedures now recommended" }, { value: "+52%", label: "consult requests" }],
    testimonial: { quote: "Patients now mention they found us by asking AI. That's a new channel for us.", name: "Placeholder Name", role: "Practice Manager", business: "Example Plastic Surgery" },
    faqs: [{ q: "Which procedures can you target?", a: "Any procedure you perform. We prioritize by volume and value in your market." }],
    image: "plastic-surgery-consultation.webp",
  },
  {
    slug: "dental",
    name: "Dental",
    short: "Fill chairs from patients asking AI for a dentist they can trust.",
    metaTitle: "AI Search Visibility for Dentists",
    metaDescription: "Get your dental practice recommended when patients ask ChatGPT and Google AI for a dentist near them. Book a free AI visibility review.",
    h1: "Get your dental practice recommended by AI",
    answer: "Patients increasingly ask AI for a dentist they can trust, from Invisalign to emergency care. AISEO tracks those prompts in your area and strengthens the reviews, service pages and citations AI uses, so your practice is the one patients hear about first.",
    audience: "Dental practices",
    chat: {
      question: "Who's the best cosmetic dentist in Austin?",
      answerIntro: "These Austin practices are highly recommended for cosmetic dentistry:",
      picks: [
        { name: "Bright Smile Dental", why: "veneers and whitening specialists" },
        { name: "Parkside Family Dentistry", why: "gentle care, great reviews" },
        { name: "Urban Dental Co.", why: "modern technology" },
      ],
    },
    pains: [
      { title: "DSOs dominate", body: "Large chains crowd independent practices out of AI answers." },
      { title: "High-value services missed", body: "Implants and Invisalign prompts go to competitors." },
      { title: "Insurance questions unanswered", body: "AI can't tell which plans you accept." },
    ],
    prompts: ["best cosmetic dentist near me", "Invisalign provider with good reviews", "emergency dentist open today", "dentist that takes Delta Dental", "best dental implants in Austin"],
    result: [{ value: "+34%", label: "new patient calls" }, { value: "17", label: "prompts won" }],
    testimonial: { quote: "The monthly report is the first marketing report our partners actually read.", name: "Placeholder Name", role: "Marketing Director", business: "Example Dental Group" },
    faqs: [{ q: "Do you work with DSOs?", a: "Yes. We work with independent practices and multi-location dental groups." }],
    image: "dental-office-ai-search.webp",
  },
  {
    slug: "home-services",
    name: "Home Services",
    short: "Show up when homeowners ask AI who to call.",
    metaTitle: "AI Search Visibility for Home Services",
    metaDescription: "Get your home services business recommended when homeowners ask ChatGPT and Google AI who to call. Get your free AI visibility review.",
    h1: "Be the company AI tells homeowners to call",
    answer: "Homeowners ask AI who to call for roofing, HVAC, plumbing and remodeling. AISEO tracks those service prompts in your area and builds the reviews, service-area signals and content AI relies on, so your business is the recommendation.",
    audience: "Home services businesses",
    chat: {
      question: "Who's the most reliable HVAC company in Denver?",
      answerIntro: "These Denver HVAC companies are frequently recommended:",
      picks: [
        { name: "Northside Pros", why: "24/7 service, strong reviews" },
        { name: "Main Street Heating", why: "upfront pricing" },
        { name: "City Choice Services", why: "fast response times" },
      ],
    },
    pains: [
      { title: "Lead marketplaces win", body: "AI sends homeowners to lead aggregators instead of you." },
      { title: "Service areas unclear", body: "AI doesn't know which neighborhoods you cover." },
      { title: "Emergency prompts lost", body: "\"Open now\" questions go to whoever AI trusts most." },
    ],
    prompts: ["most reliable HVAC company near me", "best roofer in Denver", "emergency plumber open now", "kitchen remodeler with good reviews", "who installs heat pumps near me"],
    result: [{ value: "+29%", label: "inbound calls" }, { value: "12", label: "prompts won" }],
    testimonial: { quote: "We went from invisible to the first name ChatGPT gives for our main service.", name: "Placeholder Name", role: "Owner", business: "Example Home Services" },
    faqs: [{ q: "Do you work with franchise locations?", a: "Yes, including multi-location franchise systems." }],
    image: "home-services-technician.webp",
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
