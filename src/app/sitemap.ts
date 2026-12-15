import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

function getActualLastModified(relativePaths: string[]): Date {
  const root = process.cwd();

  try {
    const output = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", ...relativePaths],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();

    if (output) {
      const parsed = new Date(output);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed;
      }
    }
  } catch {
    // Fall back to filesystem mtime when git history is unavailable
  }

  let latestMs = 0;
  for (const rel of relativePaths) {
    try {
      const stat = fs.statSync(path.join(root, rel));
      if (stat.mtimeMs > latestMs) {
        latestMs = stat.mtimeMs;
      }
    } catch {
      // Ignore missing optional dependency path
    }
  }

  return latestMs > 0 ? new Date(latestMs) : new Date(0);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/$/, "");

  return [
    {
      url: base,
      lastModified: getActualLastModified([
        "src/app/page.tsx",
        "src/components/home/story-experience.tsx",
        "src/data/site.ts",
        "src/data/products.ts",
      ]),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/work`,
      lastModified: getActualLastModified([
        "src/app/work/page.tsx",
        "src/components/project/famous-fashion-hub-showcase.tsx",
        "src/data/site.ts",
      ]),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/contact`,
      lastModified: getActualLastModified([
        "src/app/contact/page.tsx",
        "src/components/inquiry/project-inquiry-form.tsx",
        "src/components/payment/razorpay-checkout.tsx",
        "src/data/products.ts",
        "src/data/site.ts",
      ]),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/privacy`,
      lastModified: getActualLastModified(["src/app/privacy/page.tsx"]),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${base}/terms`,
      lastModified: getActualLastModified(["src/app/terms/page.tsx"]),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${base}/refund-policy`,
      lastModified: getActualLastModified(["src/app/refund-policy/page.tsx"]),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
