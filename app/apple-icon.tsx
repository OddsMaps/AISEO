import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#fff", display: "flex", flexWrap: "wrap", alignContent: "center", justifyContent: "center", gap: 14, padding: 34 }}>
        {["#f55200", "#4d4848", "#f55200", "#cccac7"].map((c) => <div key={c} style={{ width: 48, height: 48, borderRadius: 999, background: c }} />)}
      </div>
    ),
    size,
  );
}
