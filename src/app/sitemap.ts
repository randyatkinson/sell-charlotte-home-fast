import type { MetadataRoute } from "next";
import { SITE_URL, STATIC_PAGES } from "@/lib/siteUrls";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return STATIC_PAGES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
