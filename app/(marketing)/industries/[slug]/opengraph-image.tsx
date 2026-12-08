import { ogImage, ogSize } from "@/lib/og";
import { getIndustry } from "@/lib/content/industries";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "AISEO";
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const item = getIndustry((await params).slug);
  return ogImage({ title: item?.h1 ?? "AISEO", eyebrow: "Industry" });
}
