import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { UserRound } from "lucide-react";
import { authors, getAuthor } from "@/lib/content/authors";
import { posts } from "@/lib/content/blog";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { graph, person } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return authors.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getAuthor((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: `${a.name}, ${a.role}`, description: `${a.name} is ${a.role} at AISEO. Read their guides on AI search visibility for dealerships, medspas and local businesses.`, path: `/authors/${a.slug}` });
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getAuthor((await params).slug);
  if (!a) notFound();
  const mine = posts.filter((p) => p.author === a.slug);
  return (
    <div className="container-site max-w-3xl pb-24 pt-28 md:pt-32">
      <JsonLd data={graph(person({ name: a.name, jobTitle: a.role, path: `/authors/${a.slug}`, sameAs: a.sameAs }))} />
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
      <h2 className="h3 mt-12 mb-4">Articles by {a.name}</h2>
      <ul className="space-y-3">{mine.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="link-underline font-medium text-primary">{p.title}</Link></li>)}</ul>
    </div>
  );
}
