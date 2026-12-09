import { ImageResponse } from "next/og";
import { siteConfig } from "./config";
import { STAMP_DATA_URI, WORDMARK_DATA_URI } from "./brand-assets";

export const ogSize = { width: 1200, height: 630 };

/** Branded OG template: ROAR wordmark, title, eyebrow, faded brand stamp. */
export function ogImage({ title, eyebrow, score }: { title: string; eyebrow?: string; score?: number }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #ffffff 0%, #f8f6f2 55%, #f8f6f2 100%)", fontFamily: "sans-serif" }}>
        {score === undefined && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={STAMP_DATA_URI} width={460} height={463} alt="" style={{ position: "absolute", right: -60, bottom: -70, opacity: 0.09 }} />
        )}
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={WORDMARK_DATA_URI} width={184} height={48} alt={siteConfig.name} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {eyebrow && <div style={{ fontSize: 26, color: "#f55200", textTransform: "uppercase", letterSpacing: 3 }}>{eyebrow}</div>}
          <div style={{ fontSize: title.length > 60 ? 58 : 72, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.05, letterSpacing: -2, maxWidth: score !== undefined ? 760 : 1050 }}>{title}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 26, color: "#6e6e6e" }}>Get recommended by ChatGPT, Gemini & Google AI</div>
          <div style={{ width: 260, height: 10, borderRadius: 999, background: "linear-gradient(90deg, #f55200, #8a2e00)" }} />
        </div>
        {score !== undefined && (
          <div style={{ position: "absolute", right: 72, top: 190, width: 260, height: 260, borderRadius: 999, border: "18px solid #f55200", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 110, fontWeight: 700, color: "#1a1a1a", background: "#fff" }}>{score}</div>
        )}
      </div>
    ),
    ogSize,
  );
}
