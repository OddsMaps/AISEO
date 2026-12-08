import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { allRoutes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes().map((r) => ({ url: `${siteConfig.url}${r.path === "/" ? "" : r.path}`, lastModified: r.lastModified, priority: r.priority }));
}
