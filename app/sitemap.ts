import type { MetadataRoute } from "next";
import { blogEntryHref, getPublishedBlogEntries } from "./lib/blogCatalogue";
import { absoluteUrl } from "./config/site";
import { AUTO_BATTLER_SERIES } from "./config/blogSeries";

export default function sitemap(): MetadataRoute.Sitemap {
  const published = getPublishedBlogEntries();
  const origin = {
    url: absoluteUrl(),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 1,
  };
  const timeline = { url: absoluteUrl(AUTO_BATTLER_SERIES.href) };

  if (published.length === 0) {
    return [origin, timeline];
  }

  return [
    origin,
    timeline,
    {
      url: absoluteUrl("/blog"),
      lastModified: published[0]?.date,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...published.map((entry) => ({
      url: absoluteUrl(blogEntryHref(entry.slug)),
      lastModified: entry.date,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
