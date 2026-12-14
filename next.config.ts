import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.aspread.pro",
          },
        ],
        destination: "https://aspread.pro/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
