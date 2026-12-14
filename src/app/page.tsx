import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/data/site";
import { StoryExperience } from "@/components/home/story-experience";

const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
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

const homepageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: siteConfig.company,
      alternateName: "ASpread Pro",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/favicon-512x512.png`,
        width: 512,
        height: 512,
      },
      description:
        "ASpread by Sanjeevanraopet Bhanuteja builds custom websites, domain setups, and payment integrations for businesses.",
      founder: {
        "@id": `${baseUrl}/#founder`,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.email,
      },
      sameAs: [...siteConfig.socialProfiles],
    },
    {
      "@type": "Person",
      "@id": `${baseUrl}/#founder`,
      name: siteConfig.founderName,
      alternateName: siteConfig.founderShortName,
      url: baseUrl,
      jobTitle: "Founder",
      worksFor: {
        "@id": `${baseUrl}/#organization`,
      },
      sameAs: [...siteConfig.socialProfiles],
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: siteConfig.company,
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <StoryExperience />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageStructuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
