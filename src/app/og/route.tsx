import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title =
    searchParams.get("title") ??
    "Backend Engineer building AI-powered systems that scale and ship.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          background: "#0A0F1E",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top: brand mark */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "28px",
              height: "3px",
              background: "#3B82F6",
              borderRadius: "2px",
            }}
          />
          <span
            style={{
              color: "#3B82F6",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            cachewithme.in
          </span>
        </div>

        {/* Middle: title */}
        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
          <h1
            style={{
              color: "#E8EDF5",
              fontSize: title.length > 60 ? "40px" : "52px",
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: "840px",
              margin: 0,
            }}
          >
            {title}
          </h1>
        </div>

        {/* Bottom: author + tagline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "#1D4ED8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: 700,
                fontSize: "18px",
              }}
            >
              A
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
              <p
                style={{
                  color: "#E8EDF5",
                  fontSize: "16px",
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                Abhishek
              </p>
              <p
                style={{ color: "#617D96", fontSize: "13px", margin: 0 }}
              >
                Backend Engineer · India
              </p>
            </div>
          </div>
          <p style={{ color: "#3D5166", fontSize: "13px", margin: 0 }}>
            Let&apos;s Cache In..
          </p>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
