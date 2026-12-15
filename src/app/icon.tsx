import { ImageResponse } from "next/og";

export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#07080a",
          color: "#c8f06a",
          fontSize: 128,
          fontWeight: 700,
          fontFamily: "Arial, sans-serif",
          letterSpacing: -4,
        }}
      >
        A
      </div>
    ),
    { ...size },
  );
}
