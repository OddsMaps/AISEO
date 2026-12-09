import type { LucideIcon } from "lucide-react";
import {
  BarChart3, Building2, Car, FileText, Gauge, LineChart, MapPin,
  PenLine, Search, Sparkles, Star, BookOpen, Trophy,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
}

export const productNav: NavItem[] = [
  { title: "AI Visibility Tracker", href: "/features/ai-visibility-tracker", description: "See where you show up across 6 AI engines.", icon: Gauge },
  { title: "Competitor Intelligence", href: "/features/competitor-intelligence", description: "Know who AI recommends instead, and why.", icon: BarChart3 },
  { title: "AI Content Engine", href: "/features/ai-content-engine", description: "Content built to be quoted by AI.", icon: PenLine },
  { title: "Reviews & Citations", href: "/features/reviews-citations", description: "Strengthen the sources AI trusts.", icon: Star },
  { title: "Local AI Rankings", href: "/features/local-ai-rankings", description: "Win the \"near me\" prompts in your market.", icon: MapPin },
  { title: "Reporting", href: "/features/reporting", description: "Clear monthly reports for owners and GMs.", icon: LineChart },
];

export const industryNav: NavItem[] = [
  { title: "Any business", href: "/industries", description: "Restaurants, law firms, SaaS, clinics and more.", icon: Building2 },
  { title: "Local businesses", href: "/features/local-ai-rankings", description: "Win the \"near me\" prompts in your city.", icon: MapPin },
  { title: "Car dealerships", href: "/industries/dealerships", description: "Example: winning \"best lease deals\" prompts.", icon: Car },
  { title: "Medspas", href: "/industries/medspas", description: "Example: winning \"best Botox near me\".", icon: Sparkles },
];

export const resourceNav: NavItem[] = [
  { title: "Blog", href: "/blog", description: "Playbooks for AI search.", icon: FileText },
  { title: "AI Search Guide", href: "/ai-search-visibility", description: "The complete guide to AI visibility.", icon: BookOpen },
  { title: "Case Studies", href: "/results", description: "How clients got recommended.", icon: Trophy },
  { title: "Free AI Visibility Check", href: "/free-ai-visibility-checker", description: "See what AI says about you.", icon: Search },
];

export const mainNav = [
  { title: "Product", items: productNav },
  { title: "Industries", items: industryNav },
  { title: "Results", href: "/results" },
  { title: "Agencies", href: "/agencies" },
  { title: "Resources", items: resourceNav },
] as const;

export const footerNav: { title: string; items: NavItem[] }[] = [
  { title: "Product", items: productNav },
  { title: "Industries", items: industryNav },
  { title: "Resources", items: [...resourceNav, { title: "Glossary", href: "/glossary" }] },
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

