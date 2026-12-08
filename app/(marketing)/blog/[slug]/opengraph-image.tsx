import { ogImage, ogSize } from "@/lib/og";
import { getPost } from "@/lib/content/blog";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "AISEO";
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const item = getPost((await params).slug);
  return ogImage({ title: item?.title ?? "AISEO", eyebrow: "Blog" });
}
