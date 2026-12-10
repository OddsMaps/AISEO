import { connection } from "next/server";
import { ogImage, ogSize } from "@/lib/og";
import { normalizeDomain } from "@/lib/scan/normalize";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Google profile and competitor audit";
// Rendered per request: any domain can be shared. No live lookup here, so link previews never use the Google quota.
export default async function Image({ params }: { params: Promise<{ domain: string }> }) {
  await connection();
  const domain = normalizeDomain(decodeURIComponent((await params).domain));
  return ogImage({ title: `Google profile audit: ${domain}`, eyebrow: "Free local competitor check" });
}
