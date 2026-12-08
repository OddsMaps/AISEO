import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories, posts } from "@/lib/content/blog";
import { PageHero } from "@/components/page/page-hero";
import { FinalCTA } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { graph, webPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { BlogGrid } from "./blog-grid";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "AI Search Blog: Playbooks for Getting Recommended",
    description: "Practical guides on getting your business recommended by ChatGPT, Gemini, Perplexity and Google AI Overviews. New playbooks every month.",
    path: "/blog",
  }),
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  return (
    <>
      <JsonLd data={graph(webPage("CollectionPage", "Blog", "/blog"))} />
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }]} eyebrow="Blog" title={<>Playbooks for <span className="text-gradient">AI search</span></>} answer="Clear, practical guides on how AI engines choose which businesses to recommend, and what you can do about it." />
      <section className="section pt-0">
        <div className="container-site">
          <Link href={`/blog/${featured.slug}`} className="group mb-12 grid overflow-hidden rounded-[24px] border border-border bg-card shadow-e2 transition-shadow hover:shadow-e3 md:grid-cols-2" data-reveal>
            <div aria-hidden className="relative min-h-56 bg-primary-soft">
              <div className="absolute inset-0 bg-[image:var(--gradient)] opacity-30 transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 dot-grid opacity-40" />
            </div>
            <div className="p-8">
              <p className="text-sm font-medium text-primary">Featured · {featured.category}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink">{featured.title}</h2>
              <p className="mt-3 text-text">{featured.description}</p>
              <span className="mt-6 inline-flex items-center gap-1 font-medium text-primary">Read the guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
          </Link>
          <BlogGrid posts={posts} categories={categories} />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
