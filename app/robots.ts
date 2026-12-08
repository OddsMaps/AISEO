import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

const PRIVATE = ["/api/", "/apply", "/booked", "/login", "/signup", "/report/"];
// Search + AI crawlers explicitly allowed on marketing content.
const BOTS = ["Googlebot", "Bingbot", "Google-Extended", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot", "Applebot-Extended", "Amazonbot", "DuckAssistBot", "meta-externalagent"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: BOTS, allow: "/", disallow: PRIVATE }, { userAgent: "*", allow: "/", disallow: PRIVATE }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
