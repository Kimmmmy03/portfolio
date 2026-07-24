import { ImageResponse } from "next/og";
import { profile } from "@/data/resume";

export const runtime = "edge";
export const alt = `${profile.name} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b1220",
          color: "#e7edf3",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontFamily: "monospace",
            fontSize: 24,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#2dd4bf",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: "#2dd4bf",
              color: "#0b1220",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 28,
            }}
          >
            A
          </div>
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.05 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 34, color: "#94a3b8" }}>{profile.tagline}</div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            fontSize: 22,
            color: "#94a3b8",
            fontFamily: "monospace",
          }}
        >
          Next.js · Flutter · FastAPI · RAG · Multi-Agent AI
        </div>
      </div>
    ),
    { ...size },
  );
}
