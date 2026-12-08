import { getPost, posts } from "@/lib/content/blog";
import { getGuide, guides } from "@/lib/content/guides";
import { sectionsToMarkdown } from "@/components/page/article";

// Served at /blog/:slug.md and /guides/:slug.md via rewrites in next.config.ts.
export function generateStaticParams() {
  return [...posts.map((p) => ({ kind: "blog", slug: p.slug })), ...guides.map((g) => ({ kind: "guides", slug: g.slug }))];
}

export async function GET(_: Request, { params }: { params: Promise<{ kind: string; slug: string }> }) {
  const { kind, slug } = await params;
  const item = kind === "blog" ? getPost(slug) : kind === "guides" ? getGuide(slug) : undefined;
  if (!item) return new Response("Not found", { status: 404 });
  const md = sectionsToMarkdown(item.title, item.description, item.sections, item.tldr) + `\n\nLast updated: ${item.updated}\n`;
  return new Response(md, { headers: { "content-type": "text/markdown; charset=utf-8", "x-robots-tag": "noindex" } });
}
