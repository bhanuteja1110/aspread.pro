import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Bhanuteja × ASpread";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoPath = path.join(process.cwd(), "public", "images", "aspread-logo.png");
  const logoBase64 = fs.readFileSync(logoPath).toString("base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(circle at 22% 18%, #1C233D 0%, #0D1016 42%, #08090C 100%)",
          color: "#F2F2F0",
          padding: "76px 88px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #202530",
            paddingBottom: "24px",
            fontSize: "18px",
            color: "#9095A1",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          <span>Bhanuteja</span>
          <span style={{ color: "#8B9BCB" }}>aspread.pro</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
          <div style={{ fontSize: "96px", fontWeight: 500, letterSpacing: "-0.04em" }}>
            BHANUTEJA
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/png;base64,${logoBase64}`}
            alt="ASpread"
            width={280}
            height={46}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #202530",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9095A1",
          }}
        >
          <span>Bhanuteja × ASpread</span>
          <span>hello@aspread.pro</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
