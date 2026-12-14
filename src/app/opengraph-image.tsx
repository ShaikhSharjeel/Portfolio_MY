import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const line = `${site.role} · React · Next.js · Node.js`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          justifyContent: "center",
          padding: "80px",
          background: "#EEF1E3",
          color: "#1E2B22",
        }}
      >
        {/* S badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: 24,
            background: "#1E2B22",
            marginBottom: 40,
          }}
        >
          <svg width="56" height="56" viewBox="0 0 96 96">
            <path
              d="M68 26 C68 12 28 12 28 32 C28 52 68 44 68 64 C68 84 28 84 28 70"
              fill="none"
              stroke="#ffffff"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          {site.name}
        </div>

        {/* terracotta pen-stroke underline */}
        <div
          style={{
            display: "flex",
            width: 220,
            height: 8,
            borderRadius: 4,
            background: "#B8451F",
            marginTop: 18,
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: 38,
            color: "#43544A",
            marginTop: 28,
          }}
        >
          {line}
        </div>
      </div>
    ),
    size,
  );
}