import { ImageResponse } from "next/og";

export const alt = "Expancube: automatización y software a medida para pymes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const pieces = [
  { x: 6, y: 74, w: 20, h: 20, c: "#FFA078" },
  { x: 30, y: 42, w: 28, h: 28, c: "#6681DB" },
  { x: 30, y: 74, w: 28, h: 20, c: "#86A0EC" },
  { x: 62, y: 6, w: 32, h: 32, c: "#A8BDF7" },
  { x: 62, y: 42, w: 32, h: 52, c: "#3450B0" },
];

export default function OpengraphImage() {
  const scale = 3.6;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#F3F6FF",
        padding: "80px",
        color: "#17224F",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
        <div style={{ fontSize: 40, fontWeight: 700 }}>Expancube</div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.05,
            marginTop: 28,
          }}
        >
          Quita a tu empresa el trabajo que no debería hacer nadie
        </div>
        <div style={{ fontSize: 28, marginTop: 28, color: "#3d4770" }}>
          Automatización y software a medida para pymes
        </div>
      </div>
      <div
        style={{
          display: "flex",
          position: "relative",
          width: 100 * scale,
          height: 100 * scale,
        }}
      >
        {pieces.map((p) => (
          <div
            key={`${p.x}-${p.y}`}
            style={{
              position: "absolute",
              left: p.x * scale,
              top: p.y * scale,
              width: p.w * scale,
              height: p.h * scale,
              borderRadius: 8 * scale,
              background: p.c,
            }}
          />
        ))}
      </div>
    </div>,
    size,
  );
}
