import { ogImage, ogSize } from "@/lib/og";
import { getTerm } from "@/lib/content/glossary";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "AISEO";
export default async function Image({ params }: { params: Promise<{ term: string }> }) {
  const item = getTerm((await params).term);
  return ogImage({ title: item?.term ?? "AISEO", eyebrow: "Glossary" });
}
