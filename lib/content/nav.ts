import type { LucideIcon } from "lucide-react";
import {
  BarChart3, Building2, Car, FileText, Gauge, Heart, Home, LineChart, MapPin,
  PenLine, Search, Smile, Sparkles, Star, BookOpen, Trophy,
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
  { title: "Car Dealerships", href: "/industries/dealerships", description: "Get recommended for lease deals and inventory.", icon: Car },
  { title: "Dealer Groups", href: "/industries/dealer-groups", description: "Visibility across every rooftop.", icon: Building2 },
  { title: "Medspas", href: "/industries/medspas", description: "Win \"best Botox near me\".", icon: Sparkles },
  { title: "Plastic Surgery", href: "/industries/plastic-surgery", description: "Be the surgeon AI trusts.", icon: Heart },
  { title: "Dental", href: "/industries/dental", description: "Fill chairs from AI search.", icon: Smile },
  { title: "Home Services", href: "/industries/home-services", description: "Show up when homeowners ask AI.", icon: Home },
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

