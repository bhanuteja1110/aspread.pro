import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  const markPath = path.join(process.cwd(), "public", "images", "aspread-mark.png");
  const markBase64 = fs.readFileSync(markPath).toString("base64");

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
          border: "1px solid #202530",
          padding: "4px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${markBase64}`}
          alt="ASpread"
          width={22}
          height={22}
        />
      </div>
    ),
    { ...size }
  );
}
