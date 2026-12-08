import { ogImage, ogSize } from "@/lib/og";
import { getComparison } from "@/lib/content/compare";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "AISEO";
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const item = getComparison((await params).slug);
  return ogImage({ title: item?.title ?? "AISEO", eyebrow: "Comparison" });
}
