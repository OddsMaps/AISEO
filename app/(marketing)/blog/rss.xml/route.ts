import { siteConfig } from "@/lib/config";
import { posts } from "@/lib/content/blog";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function GET() {
  const items = posts
    .map((p) => `<item><title>${esc(p.title)}</title><link>${siteConfig.url}/blog/${p.slug}</link><guid>${siteConfig.url}/blog/${p.slug}</guid><pubDate>${new Date(p.date + "T12:00:00Z").toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`)
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(siteConfig.name)} Blog</title><link>${siteConfig.url}/blog</link><description>Playbooks for AI search visibility</description><language>en-us</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
