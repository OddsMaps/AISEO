import { siteConfig } from "./config";
import type { FAQ } from "./content/faqs";

/** Typed JSON-LD builders. Render with <JsonLd data={...} /> on the server. */
type Thing = Record<string, unknown>;
const url = (path = "") => `${siteConfig.url}${path}`;
export const ORG_ID = url("/#organization");
export const SITE_ID = url("/#website");

export function organization(): Thing {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: url("/"),
    alternateName: "ROAR Visibility",
    logo: { "@type": "ImageObject", "@id": url("/#logo"), url: url("/brand/roar-logo.png"), contentUrl: url("/brand/roar-logo.png"), width: 512, height: 512, caption: siteConfig.name },
    image: { "@id": url("/#logo") },
    description: siteConfig.definition,
    slogan: siteConfig.tagline,
    foundingDate: siteConfig.foundingDate,
    email: siteConfig.contact.email,
    address: postalAddress(),
    areaServed: { "@type": "Country", name: "United States" },
    knowsAbout: siteConfig.knowsAbout,
    contactPoint: { "@type": "ContactPoint", contactType: "sales", email: siteConfig.contact.email, ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}), availableLanguage: "English", areaServed: "US" },
    ...(siteConfig.sameAs.length ? { sameAs: siteConfig.sameAs } : {}),
  };
}

export function postalAddress(): Thing {
  const a = siteConfig.contact.address;
  return { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.city, addressRegion: a.region, postalCode: a.postalCode, addressCountry: a.country };
}

export function website(): Thing {
  return { "@type": "WebSite", "@id": SITE_ID, url: url("/"), name: siteConfig.name, description: siteConfig.definition, publisher: { "@id": ORG_ID }, inLanguage: "en-US" };
}

export function service(opts: { name: string; description: string; path: string; audience?: string }): Thing {
  return {
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: url(opts.path),
    serviceType: "AI Search Visibility / Generative Engine Optimization",
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United States" },
    ...(opts.audience ? { audience: { "@type": "BusinessAudience", audienceType: opts.audience } } : {}),
  };
}

export function faqPage(faqs: FAQ[]): Thing {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbs(items: { name: string; path: string }[]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: url(it.path) })),
  };
}

export function softwareApp(opts: { name: string; description: string; path: string; free?: boolean }): Thing {
  return {
    "@type": "SoftwareApplication",
    name: opts.name,
    description: opts.description,
    url: url(opts.path),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    publisher: { "@id": ORG_ID },
    ...(opts.free ? { offers: { "@type": "Offer", price: 0, priceCurrency: "USD" } } : {}),
  };
}

export function article(opts: { type?: "Article" | "BlogPosting"; headline: string; description: string; path: string; image?: string; datePublished: string; dateModified: string; author?: { name: string; path: string; sameAs?: string[]; type?: "Person" | "Organization" }; about?: string; citations?: { title: string; url: string; publisher: string }[] }): Thing {
  return {
    "@type": opts.type ?? "Article",
    headline: opts.headline,
    description: opts.description,
    url: url(opts.path),
    mainEntityOfPage: url(opts.path),
    image: opts.image ? url(opts.image) : url("/opengraph-image"),
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    publisher: { "@id": ORG_ID },
    ...(opts.author ? { author: { "@type": opts.author.type ?? "Person", name: opts.author.name, url: url(opts.author.path), ...(opts.author.type === "Organization" ? { parentOrganization: { "@id": ORG_ID } } : {}), ...(opts.author.sameAs?.length ? { sameAs: opts.author.sameAs } : {}) } } : { author: { "@id": ORG_ID } }),
    inLanguage: "en-US",
    isPartOf: { "@id": SITE_ID },
    ...(opts.about ? { about: { "@type": "Thing", name: opts.about } } : {}),
    ...(opts.citations?.length ? { citation: opts.citations.map((c) => ({ "@type": "CreativeWork", name: c.title, url: c.url, publisher: { "@type": "Organization", name: c.publisher } })) } : {}),
  };
}

export function howTo(name: string, steps: { name: string; text: string }[]): Thing {
  return { "@type": "HowTo", name, step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) };
}

export function definedTerm(name: string, description: string, path: string): Thing {
  return { "@type": "DefinedTerm", name, description, url: url(path), inDefinedTermSet: { "@type": "DefinedTermSet", name: `${siteConfig.name} AI Search Glossary`, url: url("/glossary") } };
}

export function webPage(type: "AboutPage" | "ContactPage" | "WebPage" | "CollectionPage" | "ProfilePage", name: string, path: string): Thing {
  return { "@type": type, name, url: url(path), isPartOf: { "@id": SITE_ID } };
}

export function person(p: { name: string; jobTitle: string; path?: string; image?: string; sameAs?: string[] }): Thing {
  return { "@type": "Person", name: p.name, jobTitle: p.jobTitle, worksFor: { "@id": ORG_ID }, ...(p.path ? { url: url(p.path) } : {}), ...(p.image ? { image: url(p.image) } : {}), ...(p.sameAs?.length ? { sameAs: p.sameAs } : {}) };
}

export function graph(...nodes: Thing[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function itemList(name: string, items: { name: string; path: string; description?: string }[]): Thing {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: url(it.path), name: it.name, ...(it.description ? { description: it.description } : {}) })),
  };
}
