import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#fff", display: "flex", flexWrap: "wrap", alignContent: "center", justifyContent: "center", gap: 14, padding: 34 }}>
        {["#1a73e8", "#ea4335", "#34a853", "#fbbc04"].map((c) => <div key={c} style={{ width: 48, height: 48, borderRadius: 999, background: c }} />)}
      </div>
    ),
    size,
  );
}
