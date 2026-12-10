import type { GlyphKind } from "@/components/ui/glyph";

export interface NavItem {
  title: string;
  href: string;
  description?: string;
  glyph?: GlyphKind;
}

export const productNav: NavItem[] = [
  { title: "AI Visibility Tracker", href: "/features/ai-visibility-tracker", description: "See where you show up across 6 AI engines.", glyph: "radar" },
  { title: "Competitor Intelligence", href: "/features/competitor-intelligence", description: "Know who AI recommends instead, and why.", glyph: "bars" },
  { title: "AI Content Engine", href: "/features/ai-content-engine", description: "Content built to be quoted by AI.", glyph: "type" },
  { title: "Reviews & Citations", href: "/features/reviews-citations", description: "Strengthen the sources AI trusts.", glyph: "stars" },
  { title: "Local AI Rankings", href: "/features/local-ai-rankings", description: "Win the \"near me\" prompts in your market.", glyph: "pin" },
  { title: "Reporting", href: "/features/reporting", description: "Clear monthly reports for owners and GMs.", glyph: "chart" },
];

export const industryNav: NavItem[] = [
  { title: "Any business", href: "/industries", description: "Restaurants, law firms, SaaS, clinics and more.", glyph: "grid" },
  { title: "Local businesses", href: "/features/local-ai-rankings", description: "Win the \"near me\" prompts in your city.", glyph: "pin" },
  { title: "Car dealerships", href: "/industries/dealerships", description: "Example: winning \"best lease deals\" prompts.", glyph: "road" },
  { title: "Medspas", href: "/industries/medspas", description: "Example: winning \"best Botox near me\".", glyph: "sparkle" },
];

export const resourceNav: NavItem[] = [
  { title: "Blog", href: "/blog", description: "Playbooks for AI search.", glyph: "pages" },
  { title: "AI Search Guide", href: "/ai-search-visibility", description: "The complete guide to AI visibility.", glyph: "book" },
  { title: "Case Studies", href: "/case-studies", description: "Full stories of businesses AI now recommends.", glyph: "trophy" },
  { title: "Free AI Visibility Check", href: "/free-ai-visibility-checker", description: "See what AI says about you.", glyph: "scan" },
  { title: "Agencies", href: "/agencies", description: "Partner with us or white-label ROAR.", glyph: "users" },
  { title: "Glossary", href: "/glossary", description: "AI search terms, explained simply.", glyph: "list" },
];

export const mainNav = [
  { title: "Product", items: productNav },
  { title: "Industries", items: industryNav },
  { title: "Results", href: "/results" },
  { title: "Resources", items: resourceNav },
] as const;

export const footerNav: { title: string; items: NavItem[] }[] = [
  { title: "Product", items: productNav },
  { title: "Industries", items: industryNav },
  { title: "Resources", items: [{ title: "Results", href: "/results" }, ...resourceNav.filter((i) => i.href !== "/agencies")] },
  {
    title: "Company",
    items: [
      { title: "About", href: "/about" },
      { title: "Agencies", href: "/agencies" },
      { title: "Contact", href: "/contact" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { title: "Privacy", href: "/privacy" },
  { title: "Terms", href: "/terms" },
  { title: "SMS Terms", href: "/sms-terms" },
];

