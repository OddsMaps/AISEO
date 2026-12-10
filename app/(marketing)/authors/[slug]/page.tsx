import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { UserRound } from "lucide-react";
import { authors, getAuthor } from "@/lib/content/authors";
import { posts } from "@/lib/content/blog";
import { guides } from "@/lib/content/guides";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { graph, ORG_ID, person, webPage } from "@/lib/schema";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return authors.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getAuthor((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.kind === "team" ? `${a.name}: Who Writes Our AI Search Guides` : `${a.name}, ${a.role}`, description: `Meet the ${a.name}, the ${a.role} behind ROAR's guides on getting recommended by ChatGPT, Gemini, Perplexity and Google AI.`, path: `/authors/${a.slug}` });
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getAuthor((await params).slug);
  if (!a) notFound();
  const path = `/authors/${a.slug}`;
  const mine = [
    ...posts.filter((p) => p.author === a.slug).map((p) => ({ title: p.title, href: `/blog/${p.slug}` })),
    ...guides.filter((g) => g.author === a.slug).map((g) => ({ title: g.title, href: `/guides/${g.slug}` })),
  ];
  const entity = a.kind === "team"
    ? { "@type": "Organization", "@id": `${siteConfig.url}${path}#team`, name: a.name, description: a.bio, url: `${siteConfig.url}${path}`, parentOrganization: { "@id": ORG_ID }, knowsAbout: a.credentials }
    : person({ name: a.name, jobTitle: a.role, path, sameAs: a.sameAs });
  return (
    <div className="container-site max-w-3xl pb-24 pt-28 md:pt-32">
      <JsonLd data={graph({ ...webPage("ProfilePage", a.name, path), mainEntity: entity })} />
      <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, { name: a.name, path: `/authors/${a.slug}` }]} />
      <div className="flex items-center gap-5">
        <span className="grid size-20 place-items-center rounded-full bg-primary-soft text-primary"><UserRound className="size-10" /></span>
        <div>
          <h1 className="font-display text-4xl font-bold text-ink">{a.name}</h1>
          <p className="text-muted">{a.role}</p>
        </div>
      </div>
      <p className="mt-6 text-lg text-text">{a.bio}</p>
      <ul className="mt-4 flex flex-wrap gap-2">{a.credentials.map((c) => <li key={c} className="rounded-full bg-surface px-3 py-1 text-sm text-text">{c}</li>)}</ul>
      <h2 className="h3 mt-12 mb-4">Guides and articles by the {a.kind === "team" ? "team" : a.name}</h2>
      <ul className="space-y-3">{mine.map((p) => <li key={p.href}><Link href={p.href} className="link-underline font-medium text-primary">{p.title}</Link></li>)}</ul>
      <h2 className="h3 mt-12 mb-4">How we write</h2>
      <ul className="list-disc space-y-2 pl-5 text-text">
        <li>Every guide opens with a direct answer, then shows the steps and the evidence behind it.</li>
        <li>We cite primary sources, such as Google Search Central and the AI companies&apos; own documentation, wherever a claim depends on them.</li>
        <li>We never promise rankings or guaranteed placement in any AI engine.</li>
        <li>Pages are reviewed as AI engines change, and each one shows its last updated date.</li>
      </ul>
    </div>
  );
}
