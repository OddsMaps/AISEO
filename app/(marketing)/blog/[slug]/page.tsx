import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/content/blog";
import { authorSchema, getAuthor } from "@/lib/content/authors";
import { sourcesBySlug } from "@/lib/content/sources";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { LastUpdated } from "@/components/page/page-hero";
import { SourceList, ArticleBody, AuthorBox, TableOfContents, TLDR } from "@/components/page/article";
import { CTABand } from "@/components/page/cta-band";
import { RelatedLinks } from "@/components/page/related-links";
import { JsonLd } from "@/components/seo/json-ld";
import { article, graph, howTo } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  const base = pageMetadata({ title: p.seoTitle ?? p.title, description: p.description, path: `/blog/${p.slug}`, type: "article" });
  return { ...base, alternates: { canonical: `/blog/${p.slug}`, types: { "text/markdown": `/blog/${p.slug}.md` } } };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const author = getAuthor(p.author)!;
  const path = `/blog/${p.slug}`;
  const steps = p.sections.find((s) => s.ordered && s.list);
  const related = posts.filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 3);
  return (
    <>
      <JsonLd
        data={graph(
          article({ type: "BlogPosting", headline: p.title, description: p.description, path, datePublished: p.date, dateModified: p.updated, author: authorSchema(author), citations: sourcesBySlug[p.slug] }),
          ...(steps ? [howTo(steps.h2, steps.list!.map((l, i) => ({ name: `Step ${i + 1}`, text: l })))] : []),
        )}
      />
      <article className="container-site pb-16 pt-28 md:pt-32">
        <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, { name: p.title, path }]} />
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div className="min-w-0 max-w-[720px]">
            <p className="text-sm font-medium text-primary">{p.category} · {p.readMinutes} min read</p>
            <h1 className="intro mt-2 font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{p.title}</h1>
            <p className="intro mt-4 text-lg text-text" style={{ "--d": 150 } as React.CSSProperties}>{p.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 text-sm text-muted">
              <span>By <a href={`/authors/${author.slug}`} className="font-medium text-ink hover:text-primary">{author.name}</a></span>
              <span aria-hidden>·</span>
              <LastUpdated date={p.updated} />
            </div>
            <TLDR items={p.tldr} />
            <ArticleBody sections={p.sections} ctaSource={`blog-${p.slug}`} />
            <SourceList sources={sourcesBySlug[p.slug]} />
            <CTABand source={`blog-${p.slug}-end`} />
            <AuthorBox author={author} />
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              <TableOfContents sections={p.sections} />
            </div>
          </aside>
        </div>
      </article>
      <RelatedLinks title="Related posts" links={related.map((r) => ({ title: r.title, href: `/blog/${r.slug}`, description: r.description }))} />
    </>
  );
}
