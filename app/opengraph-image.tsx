import { ImageResponse } from "next/og";

export const alt = "Hima MG — Software Engineer & Digital Product Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#F7F9FC", color: "#151A23", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#657080" }}>SOFTWARE ENGINEER · FULL-STACK · PRODUCT BUILDER</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>
          <span>BUILDING</span>
          <span>WHAT&apos;S NEXT<span style={{ color: "#6C9FF5" }}>.</span></span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
          <span style={{ fontWeight: 700 }}>HIMA MG</span>
          <span style={{ color: "#657080" }}>Kerala, India</span>
        </div>
      </div>
    ),
    size,
  );
}
