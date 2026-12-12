import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Arch Labs — Connect. Create. Conquer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07080a",
          color: "#f5f5f2",
          padding: "64px 72px",
          fontFamily: "Arial, sans-serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 75% 35%, rgba(200,240,106,0.22), transparent 28%), radial-gradient(circle at 80% 60%, rgba(125,211,252,0.12), transparent 20%)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 72, height: 72, background: "#fff", color: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, fontWeight: 700, borderRadius: 14 }}>A</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 4 }}>ARCH LABS</div>
            <div style={{ fontSize: 14, letterSpacing: 6, color: "#c8f06a", marginTop: 8 }}>CONNECT. CREATE. CONQUER.</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 860 }}>
          <div style={{ fontSize: 72, lineHeight: 1.02, fontWeight: 700, letterSpacing: -2 }}>We build. You grow.</div>
          <div style={{ fontSize: 28, color: "#a1a1a6", lineHeight: 1.5 }}>Web products, SEO growth, and AI data annotation.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 20, color: "#a1a1a6" }}>
          <div>arch-labs.studio</div>
          <div style={{ display: "flex", gap: 18, color: "#c8f06a", fontSize: 18, letterSpacing: 2 }}>
            <span>BUILD</span><span style={{color:'#555'}}>•</span><span>GROW</span><span style={{color:'#555'}}>•</span><span>TRAIN</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
