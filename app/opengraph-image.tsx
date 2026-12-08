import { ogImage, ogSize } from "@/lib/og";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "AISEO: get recommended by ChatGPT and AI search";
export default function Image() {
  return ogImage({ title: "Is AI recommending your business — or your competitor?", eyebrow: "AI search visibility" });
}
