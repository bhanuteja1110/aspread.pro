import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/data/site";
import { StoryExperience } from "@/components/home/story-experience";

const homeTitle = `${siteConfig.company} — Digital Products & Technology`;

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.company,
    title: homeTitle,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: homeTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: siteConfig.description,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: homeTitle,
      },
    ],
  },
};

export default function HomePage() {
  return <StoryExperience />;
}
