import { siteConfig } from "@/lib/config";
import { features } from "@/lib/content/features";
import { industries } from "@/lib/content/industries";
import { homeFaqs } from "@/lib/content/faqs";
import { howItWorks, engagements } from "@/lib/content/home";
import { pillar } from "@/lib/content/pillar";
import { sectionsToMarkdown } from "@/components/page/article";

// The whole business in one fetch, for AI tools.
export function GET() {
  const out: string[] = [`# ${siteConfig.name}`, "", `> ${siteConfig.definition}`, "", siteConfig.tagline, ""];
  out.push("## How it works", "", ...howItWorks.map((s, i) => `${i + 1}. **${s.title}**: ${s.body}`), "");
  out.push("## Engagement options", "", "No public pricing. Every plan is custom-built after a free AI visibility review.", "", ...engagements.map((e) => `- **${e.title}**: ${e.body} Includes: ${e.items.join(", ")}.`), "");
  out.push("## Features", "");
  for (const f of features) out.push(`### ${f.title}`, "", f.answer, "", ...f.benefits.map((b) => `- **${b.title}**: ${b.body}`), "", `URL: ${siteConfig.url}/features/${f.slug}`, "");
  out.push("## Industries", "");
  for (const i of industries) out.push(`### ${i.name}`, "", i.answer, "", `Example prompts: ${i.prompts.map((p) => `"${p}"`).join(", ")}`, "", `URL: ${siteConfig.url}/industries/${i.slug}`, "");
  out.push("## FAQ", "", ...homeFaqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]));
  out.push(sectionsToMarkdown(pillar.title, pillar.description, pillar.sections, pillar.tldr).replace(/^# /, "## "), "");
  out.push("## Contact", "", `Email: ${siteConfig.contact.email}`, `Website: ${siteConfig.url}`, `Book a free AI visibility review: ${siteConfig.url}/apply`, "");
  return new Response(out.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
