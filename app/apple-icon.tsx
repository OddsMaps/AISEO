import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#fff", display: "flex", flexWrap: "wrap", alignContent: "center", justifyContent: "center", gap: 14, padding: 34 }}>
        {["#248232", "#2d3a3a", "#2ba84a", "#7fd492"].map((c) => <div key={c} style={{ width: 48, height: 48, borderRadius: 999, background: c }} />)}
      </div>
    ),
    size,
  );
}
