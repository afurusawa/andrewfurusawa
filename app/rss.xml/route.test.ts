import { expect, it } from "vitest";
import { withBlogFixture } from "../lib/blogTestFixture";

it("includes published checkpoints in the Writing feed and omits draft checkpoints", async () => {
  await withBlogFixture(async () => {
    const { GET } = await import("./route");
    const response = await GET();
    const xml = await response.text();

    expect(response.headers.get("Content-Type")).toContain("application/rss+xml");
    expect([...xml.matchAll(/<guid>(.*?)<\/guid>/g)].map((match) => match[1])).toEqual([
      "https://andrewfurusawa.dev/blog/other-writing",
      "https://andrewfurusawa.dev/blog/second-checkpoint",
      "https://andrewfurusawa.dev/blog/first-checkpoint",
    ]);
    expect(xml).not.toContain("Draft checkpoint");
  });
});
