import { connection } from "next/server";
import { ogImage, ogSize } from "@/lib/og";
import { mockScan } from "@/lib/scan/mock";
import { normalizeDomain } from "@/lib/scan/normalize";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "AI visibility report";
// Rendered per request: any domain can be shared.
export default async function Image({ params }: { params: Promise<{ domain: string }> }) {
  await connection();
  const domain = normalizeDomain(decodeURIComponent((await params).domain));
  return ogImage({ title: `AI visibility report: ${domain}`, eyebrow: "Free AI visibility check", score: mockScan(domain).score });
}
