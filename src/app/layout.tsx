import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { MotionProvider } from "@/components/motion/luxury-motion";
import { AmbientBackdrop } from "@/components/background/ambient-backdrop";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.signature}`,
    template: `%s — ${siteConfig.signature}`,
  },
  description: `${siteConfig.name} — ${siteConfig.company}. Personal portfolio featuring ${siteConfig.project.displayName}.`,
  authors: [{ name: siteConfig.name, url: siteConfig.companyUrl }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.signature,
    title: siteConfig.signature,
    description: `${siteConfig.name} — ${siteConfig.company}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.signature,
    description: `${siteConfig.name} — ${siteConfig.company}.`,
  },
  robots: {
    index: true,
    follow: true,
  },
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
      </body>
    </html>
  );
}
