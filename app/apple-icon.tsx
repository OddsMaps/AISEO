import { ImageResponse } from "next/og";
import { STAMP_DATA_URI } from "@/lib/brand-assets";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img src={STAMP_DATA_URI} width={124} height={125} alt="" />
      </div>
    ),
    size,
  );
}
