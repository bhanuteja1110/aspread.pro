import React from "react";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { MotionProvider } from "@/components/motion/luxury-motion";
import { AmbientBackdrop } from "@/components/background/ambient-backdrop";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import GoogleAnalytics from "./components/GoogleAnalytics";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const defaultTitle = `${siteConfig.company} — Digital Products & Technology`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  applicationName: siteConfig.company,
  title: {
    default: defaultTitle,
    template: `%s — ${siteConfig.company}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.founderName, url: baseUrl }],
  creator: siteConfig.founderName,
  publisher: siteConfig.company,
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "48x48" },
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
      { url: "/favicon-96x96.png?v=2", type: "image/png", sizes: "96x96" },
      { url: "/favicon-48x48.png?v=2", type: "image/png", sizes: "48x48" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: siteConfig.company,
    title: defaultTitle,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: defaultTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: defaultTitle,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08090C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${ibmPlexMono.variable} dark`}
    >
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2182741250585427"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[#08090C] font-sans text-[#F2F2F0] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-[#8B9BCB] focus:bg-[#141821] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#F2F2F0]"
        >
          Skip to content
        </a>
        <MotionProvider>
          <AmbientBackdrop />
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </MotionProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
