import { siteConfig } from "@/lib/config";
import { allRoutes, type SiteRoute } from "@/lib/routes";

// llmstxt.org format, generated from the same route registry as the sitemap.
export function GET() {
  const groups: Record<string, SiteRoute[]> = {};
  for (const r of allRoutes()) if (r.priority >= 0.5 && r.path !== "/") (groups[r.group] ??= []).push(r);
  const order: [string, string][] = [["Product", "Product"], ["Industries", "Industries"], ["Results", "Results"], ["Guides", "Guides"], ["Core", "Free tools"], ["Compare", "Comparisons"], ["Company", "About & Contact"], ["Blog", "Blog"]];
  const lines = [`# ${siteConfig.name}`, "", `> ${siteConfig.definition}`, "", "Plans are custom; there is no public pricing. Every engagement starts with a free AI visibility review and strategy call.", ""];
  for (const [k, label] of order) {
    if (!groups[k]?.length) continue;
    lines.push(`## ${label}`, "", ...groups[k].map((r) => `- [${r.title}](${siteConfig.url}${r.path}): ${r.description}`), "");
  }
  lines.push("## Optional", "", `- [Full site content](${siteConfig.url}/llms-full.txt): Core pages compiled into one markdown file`, "");
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
