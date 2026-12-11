import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(circle at 85% 15%, rgba(245,158,11,0.18), transparent 55%), #0e0f11",
          color: "#e7e5e4",
        }}
      >
        <div style={{ fontSize: 32, color: "#f59e0b", fontFamily: "monospace" }}>
          ~/mario
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24, letterSpacing: -2 }}>
          {profile.name}
        </div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#a8a29e" }}>
          {profile.role}
        </div>
        <div style={{ display: "flex", width: 120, height: 6, marginTop: 48, background: "#f59e0b", borderRadius: 3 }} />
      </div>
    ),
    size,
  );
}
