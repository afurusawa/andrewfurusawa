import { describe, expect, it } from "vitest";
import { getPublishedBlogEntries } from "./lib/blogCatalogue";
import { withBlogFixture } from "./lib/blogTestFixture";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("always lists the public origin and never names /90s", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls[0]).toBe("https://andrewfurusawa.dev");
    expect(urls.join("\n")).not.toContain("/90s");
  });

  it("adds writing routes only when a post is published", () => {
    const urls = sitemap().map((entry) => entry.url);
    const published = getPublishedBlogEntries();

    if (published.length === 0) {
      expect(urls).toEqual([
        "https://andrewfurusawa.dev",
        "https://andrewfurusawa.dev/making-an-auto-battler",
      ]);
      return;
    }

    expect(urls).toContain("https://andrewfurusawa.dev/blog");
    for (const entry of published) {
      expect(urls).toContain(`https://andrewfurusawa.dev/blog/${entry.slug}`);
    }
  });

  it("lists the timeline and published checkpoints at their canonical URLs", async () => {
    await withBlogFixture(async () => {
      const { default: fixtureSitemap } = await import("./sitemap");
      expect(fixtureSitemap().map((entry) => entry.url)).toEqual([
        "https://andrewfurusawa.dev",
        "https://andrewfurusawa.dev/making-an-auto-battler",
        "https://andrewfurusawa.dev/blog",
        "https://andrewfurusawa.dev/blog/other-writing",
        "https://andrewfurusawa.dev/blog/second-checkpoint",
        "https://andrewfurusawa.dev/blog/first-checkpoint",
      ]);
    });
  });
});
