import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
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
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #09090b 0%, #14142b 100%)",
          color: "#fafafa",
        }}
      >
        <div style={{ fontSize: 34, color: "#a78bfa", marginBottom: 24 }}>SS.</div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>{site.name}</div>
        <div style={{ fontSize: 40, color: "#a1a1aa", marginTop: 20 }}>
          {site.role} · React · Next.js · Node.js
        </div>
      </div>
    ),
    size,
  );
}
