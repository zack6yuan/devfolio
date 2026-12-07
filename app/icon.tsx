import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// "ZY" monogram on ink, matching the site palette.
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
          background: "#141210",
          color: "#F3F2EE",
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: -3,
        }}
      >
        zy
      </div>
    ),
    { ...size },
  );
}
