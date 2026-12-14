import type { Metadata } from "next";
import React from "react";
import { StoryExperience } from "@/components/home/story-experience";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <StoryExperience />;
}
