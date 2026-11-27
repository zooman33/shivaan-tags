import { ImageResponse } from "next/og"

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = "image/png"
export const ogAlt = "Shivaan Tags — metal aglets, any size, made in Mumbai"

const metals = ["#d5dbe0", "#d4a84b", "#1a1c1f", "#e6c56a", "#6a4e32"]

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#f3f0e8",
          color: "#16181b",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 460,
            height: "100%",
            background: "#16181b",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          {metals.map((color) => (
            <div
              key={color}
              style={{
                width: 42,
                height: 150,
                borderRadius: 21,
                background: color,
                border: "1px solid rgba(255,255,255,0.25)",
              }}
            />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 740,
            padding: "56px 56px",
          }}
        >
          <div style={{ display: "flex", fontSize: 18, letterSpacing: 3, color: "#5e4524" }}>
            MUMBAI
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 68, lineHeight: 0.95, letterSpacing: -1.5 }}>Shivaan Tags</div>
            <div style={{ marginTop: 18, fontSize: 30, lineHeight: 1.25 }}>
              Any size, made to your exact spec.
            </div>
            <div style={{ marginTop: 12, fontSize: 22, color: "#3a3834" }}>
              Very competitive prices. Free samples, couriered. Quote within 24 hours.
            </div>
          </div>
          <div style={{ fontSize: 22 }}>+91 90829 38014</div>
        </div>
      </div>
    ),
    { ...ogSize },
  )
}
