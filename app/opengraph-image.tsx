import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt = "Ojas Neve — AI/ML Engineer, Generative AI, LLMs & RAG";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background:
          "radial-gradient(circle at 82% 28%, rgba(200, 80, 45, 0.16), transparent 42%), radial-gradient(circle at 18% 85%, rgba(14, 138, 135, 0.12), transparent 40%), #F4ECDD",
        color: "#1C1713",
        fontFamily: "Georgia, serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 18,
            letterSpacing: 3.5,
            textTransform: "uppercase",
            fontFamily: "sans-serif",
            color: "#A73E1F",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: "#0E8A87",
            }}
          />
          <span>AI/ML ENGINEER · RAG & LLM SYSTEMS</span>
        </div>
        <div
          style={{
            fontSize: 34,
            color: "#1C1713",
            display: "flex",
          }}
        >
          <span>O</span>
          <span style={{ color: "#C8502D", fontStyle: "italic" }}>N</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{
            display: "flex",
            fontSize: 112,
            lineHeight: 0.94,
            letterSpacing: -2,
          }}
        >
          <span>Ojas&nbsp;</span>
          <span style={{ color: "#C8502D", fontStyle: "italic" }}>Neve</span>
        </div>
        <div
          style={{
            fontSize: 28,
            fontFamily: "sans-serif",
            color: "#61584F",
            maxWidth: 860,
            lineHeight: 1.35,
          }}
        >
          {siteConfig.tagline}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 44,
          borderTop: "1px solid rgba(28, 23, 19, 0.14)",
          paddingTop: 28,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span style={{ fontSize: 34, fontWeight: 700, color: "#1C1713" }}>~300K</span>
          <span style={{ fontSize: 13, letterSpacing: 2, color: "#61584F" }}>CHUNKS INDEXED</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span style={{ fontSize: 34, fontWeight: 700, color: "#C8502D" }}>32 ms</span>
          <span style={{ fontSize: 13, letterSpacing: 2, color: "#61584F" }}>
            P50 FILTERED SEARCH
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span style={{ fontSize: 34, fontWeight: 700, color: "#0E8A87" }}>70%</span>
          <span style={{ fontSize: 13, letterSpacing: 2, color: "#61584F" }}>FASTER WORKFLOWS</span>
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
