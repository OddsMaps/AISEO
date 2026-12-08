import { ogImage, ogSize } from "@/lib/og";
import { getGuide } from "@/lib/content/guides";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "AISEO";
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const item = getGuide((await params).slug);
  return ogImage({ title: item?.title ?? "AISEO", eyebrow: "Guide" });
}
