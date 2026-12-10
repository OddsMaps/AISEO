import { getAuthor } from "@/lib/content/authors";
import type { Section } from "@/lib/content/blog";
import { Breadcrumbs } from "./breadcrumbs";
import { LastUpdated } from "./page-hero";
import { ArticleBody, AuthorBox, SourceList, TableOfContents, TLDR } from "./article";
import type { Source } from "@/lib/content/sources";
import { CTABand } from "./cta-band";

/** Shared long-form layout for the pillar page and cluster guides. */
export function GuideLayout({ crumbs, title, description, updated, authorSlug, tldr, sections, ctaSource, children, aside, sources }: {
  crumbs: { name: string; path: string }[]; title: string; description: string; updated: string; authorSlug: string; tldr: string[]; sections: Section[]; ctaSource: string; children?: React.ReactNode; aside?: React.ReactNode; sources?: Source[];
}) {
  const author = getAuthor(authorSlug)!;
  return (
    <article className="container-site pb-16 pt-28 md:pt-32">
      <Breadcrumbs items={crumbs} />
      <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0 max-w-[720px]">
          <h1 className="intro font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{title}</h1>
          <p className="intro mt-4 text-lg text-text" style={{ "--d": 150 } as React.CSSProperties}>{description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 text-sm text-muted">
            <span>By <a href={`/authors/${author.slug}`} className="font-medium text-ink hover:text-primary">{author.name}</a></span>
            <span aria-hidden>·</span>
            <LastUpdated date={updated} />
          </div>
          <TLDR items={tldr} />
          <ArticleBody sections={sections} ctaSource={ctaSource} />
          {children}
          <SourceList sources={sources} />
          <CTABand source={`${ctaSource}-end`} />
          <AuthorBox author={author} />
        </div>
        <aside className="hidden lg:block"><div className="sticky top-24 space-y-4"><TableOfContents sections={sections} />{aside}</div></aside>
      </div>
    </article>
  );
}
