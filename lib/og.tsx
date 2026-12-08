import { ImageResponse } from "next/og";
import { siteConfig } from "./config";

export const ogSize = { width: 1200, height: 630 };

/** Branded OG template: title, eyebrow, four-dot mark, signature gradient. */
export function ogImage({ title, eyebrow, score }: { title: string; eyebrow?: string; score?: number }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #ffffff 0%, #eef3fe 55%, #f6effe 100%)", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", flexWrap: "wrap", width: 44, gap: 6 }}>
            {["#1a73e8", "#ea4335", "#34a853", "#fbbc04"].map((c) => <div key={c} style={{ width: 19, height: 19, borderRadius: 999, background: c }} />)}
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#1f2329" }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {eyebrow && <div style={{ fontSize: 26, color: "#1a73e8", textTransform: "uppercase", letterSpacing: 3 }}>{eyebrow}</div>}
          <div style={{ fontSize: title.length > 60 ? 58 : 72, fontWeight: 700, color: "#1f2329", lineHeight: 1.05, letterSpacing: -2, maxWidth: score !== undefined ? 760 : 1050 }}>{title}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 26, color: "#5e6368" }}>Get recommended by ChatGPT, Gemini & Google AI</div>
          <div style={{ width: 260, height: 10, borderRadius: 999, background: "linear-gradient(90deg, #1a73e8, #8e44ef, #ea4335)" }} />
        </div>
        {score !== undefined && (
          <div style={{ position: "absolute", right: 72, top: 190, width: 260, height: 260, borderRadius: 999, border: "18px solid #1a73e8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 110, fontWeight: 700, color: "#1f2329", background: "#fff" }}>{score}</div>
        )}
      </div>
    ),
    ogSize,
  );
}
