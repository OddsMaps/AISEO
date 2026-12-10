import { features } from "./content/features";
import { industries } from "./content/industries";
import { posts } from "./content/blog";
import { guides } from "./content/guides";
import { glossary } from "./content/glossary";
import { comparisons } from "./content/compare";
import { caseStudies } from "./content/case-studies";
import { authors } from "./content/authors";

/** Every indexable page, in one place. Feeds sitemap.xml and llms.txt so they never drift. */
export interface SiteRoute { path: string; title: string; description: string; lastModified: string; group: "Core" | "Product" | "Industries" | "Results" | "Guides" | "Blog" | "Glossary" | "Compare" | "Company"; priority: number }

const D = "2026-12-08";
export function allRoutes(): SiteRoute[] {
  return [
    { path: "/", title: "ROAR homepage", description: "AI search visibility for any business.", lastModified: D, group: "Core", priority: 1 },
    { path: "/free-ai-visibility-checker", title: "Free AI visibility checker", description: "Check whether ChatGPT and Google AI recommend your business.", lastModified: D, group: "Core", priority: 0.9 },
    { path: "/features", title: "Features", description: "Everything in the ROAR platform.", lastModified: D, group: "Product", priority: 0.8 },
    ...features.map((f) => ({ path: `/features/${f.slug}`, title: f.title, description: f.short, lastModified: D, group: "Product" as const, priority: 0.8 })),
    { path: "/industries", title: "Industries", description: "AI visibility by industry.", lastModified: D, group: "Industries", priority: 0.8 },
    ...industries.map((i) => ({ path: `/industries/${i.slug}`, title: `AI visibility for ${i.name}`, description: i.short, lastModified: D, group: "Industries" as const, priority: 0.8 })),
    { path: "/results", title: "AI visibility results", description: "Average score lift, prompts won and before and after AI answers.", lastModified: "2026-12-10", group: "Results", priority: 0.8 },
    { path: "/case-studies", title: "AI visibility case studies", description: "Step-by-step stories of businesses that got recommended by AI.", lastModified: "2026-12-10", group: "Results", priority: 0.8 },
    ...caseStudies.map((c) => ({ path: `/case-studies/${c.slug}`, title: c.title, description: c.summary, lastModified: c.date, group: "Results" as const, priority: 0.6 })),
    { path: "/ai-search-visibility", title: "The complete guide to AI search visibility", description: "Pillar guide to GEO for local businesses.", lastModified: "2026-12-05", group: "Guides", priority: 0.9 },
    ...guides.map((g) => ({ path: `/guides/${g.slug}`, title: g.title, description: g.description, lastModified: g.updated, group: "Guides" as const, priority: 0.7 })),
    { path: "/blog", title: "Blog", description: "Playbooks for AI search.", lastModified: D, group: "Blog", priority: 0.7 },
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, title: p.title, description: p.description, lastModified: p.updated, group: "Blog" as const, priority: 0.6 })),
    { path: "/glossary", title: "AI search glossary", description: "Definitions of AI search terms.", lastModified: D, group: "Glossary", priority: 0.5 },
    ...glossary.map((t) => ({ path: `/glossary/${t.slug}`, title: t.term, description: t.definition, lastModified: D, group: "Glossary" as const, priority: 0.4 })),
    ...comparisons.map((c) => ({ path: `/compare/${c.slug}`, title: c.title, description: c.description, lastModified: D, group: "Compare" as const, priority: 0.6 })),
    { path: "/agencies", title: "Agency partner program", description: "White-label AI visibility for agencies.", lastModified: D, group: "Company", priority: 0.7 },
    { path: "/about", title: "About ROAR", description: "Mission, story and team.", lastModified: D, group: "Company", priority: 0.6 },
    { path: "/contact", title: "Contact", description: "Contact the ROAR team.", lastModified: D, group: "Company", priority: 0.5 },
    ...authors.map((a) => ({ path: `/authors/${a.slug}`, title: a.name, description: a.role, lastModified: D, group: "Company" as const, priority: 0.3 })),
    { path: "/privacy", title: "Privacy Policy", description: "Privacy policy.", lastModified: D, group: "Company", priority: 0.2 },
    { path: "/terms", title: "Terms of Service", description: "Terms.", lastModified: D, group: "Company", priority: 0.2 },
    { path: "/sms-terms", title: "SMS Terms", description: "SMS program terms.", lastModified: D, group: "Company", priority: 0.2 },
  ];
}
