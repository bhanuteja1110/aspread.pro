import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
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
          background: "#08090C",
          border: "1.5px solid #5268B8",
        }}
      >
        <div
          style={{
            width: "8px",
            height: "8px",
            background: "#8B9BCB",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
