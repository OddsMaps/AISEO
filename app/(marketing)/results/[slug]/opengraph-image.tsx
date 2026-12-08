import { ogImage, ogSize } from "@/lib/og";
import { getCaseStudy } from "@/lib/content/case-studies";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "AISEO";
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const item = getCaseStudy((await params).slug);
  return ogImage({ title: item?.title ?? "AISEO", eyebrow: "Case study" });
}
