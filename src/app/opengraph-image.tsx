import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "ASpread";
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
          backgroundColor: "#000000",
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
            borderBottom: "1px solid #313131",
            paddingBottom: "24px",
            fontSize: "18px",
            color: "#9B9B9B",
          }}
        >
          <span>ASpread · Web & Digital Solutions Studio</span>
          <span style={{ color: "#8B9BCB" }}>aspread.pro</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/png;base64,${logoBase64}`}
            alt="ASpread"
            width={420}
            height={69}
          />
          <div
            style={{
              fontSize: "36px",
              fontWeight: 600,
              color: "#F2F2F0",
              maxWidth: "820px",
              lineHeight: 1.15,
            }}
          >
            Digital experiences, websites and custom solutions for businesses.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #313131",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9B9B9B",
          }}
        >
          <span>Packages from INR 5,000</span>
          <span>hello@aspread.pro</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
