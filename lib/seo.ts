import type { Metadata } from "next";
import { siteConfig } from "./config";

/**
 * Per-page metadata: unique title (brand suffix via template), description,
 * canonical, Open Graph and Twitter. OG images come from opengraph-image files.
 */
export function pageMetadata({
  title, absoluteTitle, description, path, noindex, type = "website",
}: { title: string; absoluteTitle?: string; description: string; path: string; noindex?: boolean; type?: "website" | "article" }): Metadata {
  const fullTitle = absoluteTitle ?? `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, title: fullTitle, description, siteName: siteConfig.name, locale: "en_US" },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
