import { ImageResponse } from "next/og";
import { SITE_DOMAIN, SITE_NAME, SITE_TAGLINE } from "@/lib/brand";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_CONTENT_TYPE = "image/png";

export const OG_ALT = `${SITE_NAME} — ${SITE_TAGLINE}`;

const TILES = [
  { label: "Quiz", color: "#ff6b4a" },
  { label: "Roadmaps", color: "#f5c542" },
  { label: "Lessons", color: "#5b8def" },
  { label: "Certs", color: "#3ddec0" },
  { label: "Portfolio", color: "#b7a6f5" },
  { label: "Jobs", color: "#ff8fb3" },
];

export function createOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0b0b0d",
          color: "#f7f7f8",
          padding: "56px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 36,
            background: "#16161a",
            padding: "48px 52px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 42,
                fontWeight: 700,
                letterSpacing: -1,
              }}
            >
              {SITE_NAME}
              <span style={{ color: "#ff6b4a" }}>.</span>
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 24,
                color: "#9a9aa3",
                fontWeight: 600,
              }}
            >
              {SITE_DOMAIN}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                display: "flex",
                fontSize: 72,
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: -2,
                maxWidth: 860,
              }}
            >
              Find your way into IT.
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 28,
                color: "#c8c8d0",
                maxWidth: 820,
                lineHeight: 1.35,
              }}
            >
              {SITE_TAGLINE}
            </div>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            {TILES.map((tile) => (
              <div
                key={tile.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: tile.color,
                  color: "#14151a",
                  borderRadius: 18,
                  padding: "14px 18px",
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                {tile.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
