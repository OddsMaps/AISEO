import { ogImage, ogSize } from "@/lib/og";
import { getFeature } from "@/lib/content/features";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "ROAR";
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const item = getFeature((await params).slug);
  return ogImage({ title: item?.h1 ?? "ROAR", eyebrow: "Feature" });
}
