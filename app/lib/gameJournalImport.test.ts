import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it, vi } from "vitest";
import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";
import { AUTO_BATTLER_SERIES } from "../config/blogSeries";
import { importJournal, rewriteSiblingJournalLinks } from "./gameJournalImport.mjs";

it("rewrites sibling link destinations while preserving Markdown and fragments", () => {
  const source = [
    '[**Previous**](<./2026-12-29-unit-picking.md#controls> "Controls")',
    "[Previous][p]",
    "[p]: 2026-12-29-unit-picking.md#evidence",
    "[Plan](../../planning/first-playable.md)",
    "[External](https://example.com/2026-12-29-unit-picking.md)",
    "`[Example](2026-12-29-unit-picking.md)`",
  ].join("\n\n");
  expect(rewriteSiblingJournalLinks(source)).toBe(
    source
      .replace("./2026-12-29-unit-picking.md#controls", "/blog/2026-12-29-unit-picking#controls")
      .replace("2026-12-29-unit-picking.md#evidence", "/blog/2026-12-29-unit-picking#evidence"),
  );
});

it("imports a journal checkpoint once and follows the blog publishing boundary", async () => {
  const root = mkdtempSync(join(tmpdir(), "journal-import-"));
  const portfolio = join(root, "portfolio");
  const journal = join(root, "game", "docs", "devlog");
  const slug = "2027-01-01-burst";
  const entry = join(journal, "entries", slug + ".md");
  const draft = join(portfolio, "content", "blog", slug + ".md");
  const screenshot = join(portfolio, "public", "blog", slug, "burst.png");
  const source = "# Can the hero aim a burst while moving?\n\nBurst adds area damage. See [controls](2026-12-29-unit-picking.md#controls).\n\n![Gold impact](../images/burst.png)\n\n## Notes to fill in\n\nHow does aiming feel?\n";
  const script = fileURLToPath(new URL("../../scripts/import-game-journal.mjs", import.meta.url));

  function handoff() {
    return spawnSync(process.execPath, [script, entry, "Ground targeting and cooldown feedback"], {
      cwd: portfolio,
      encoding: "utf8",
    });
  }

  async function checkVisibility(published: boolean) {
    vi.resetModules();
    const { getPublishedBlogEntries, getPublishedAutoBattlerEntries, getPublishedBlogSlugs, getRenderedBlogEntry } =
      await import("./blogCatalogue");
    const { GET } = await import("../rss.xml/route");
    const { default: sitemap } = await import("../sitemap");
    const expected = published ? [slug] : [];
    expect(getPublishedBlogEntries().map((post) => post.slug)).toEqual(expected);
    expect(getPublishedAutoBattlerEntries().map((post) => post.slug)).toEqual(expected);
    expect(getPublishedBlogSlugs()).toEqual(expected);
    expect(Boolean(await getRenderedBlogEntry(slug))).toBe(published);
    expect((await (await GET()).text()).includes("/blog/" + slug)).toBe(published);
    expect(sitemap().some(({ url }) => url.endsWith("/blog/" + slug))).toBe(published);
  }

  try {
    mkdirSync(portfolio);
    mkdirSync(join(journal, "entries"), { recursive: true });
    mkdirSync(join(journal, "images"));
    writeFileSync(entry, source);
    writeFileSync(join(journal, "images", "burst.png"), "checkpoint image");

    const first = handoff();
    expect(first.status, first.stderr).toBe(0);
    const post = await createReader(portfolio, config).collections.posts.read(slug);
    expect(post).toMatchObject({
      title: "Can the hero aim a burst while moving?",
      date: "2027-01-01",
      summary: "Ground targeting and cooldown feedback",
      series: AUTO_BATTLER_SERIES.marker,
      draft: true,
    });
    expect(JSON.stringify((await post?.content())?.node)).toContain("/blog/" + slug + "/burst.png");
    expect(readFileSync(draft, "utf8")).toContain("![Gold impact](/blog/" + slug + "/burst.png)");
    expect(readFileSync(draft, "utf8")).toContain("[controls](/blog/2026-12-29-unit-picking#controls)");
    expect(readFileSync(screenshot, "utf8")).toBe("checkpoint image");
    expect(readFileSync(entry, "utf8")).toBe(source);

    const cwd = vi.spyOn(process, "cwd").mockReturnValue(portfolio);
    try {
      await checkVisibility(false);
      const edited = readFileSync(draft, "utf8").replace("Burst adds area damage.", "Andrew edited this.");
      writeFileSync(draft, edited);
      writeFileSync(screenshot, "Andrew edited the screenshot.");
      rmSync(join(journal, "images", "burst.png"));
      expect(importJournal(entry, "A different summary", portfolio)).toBe("Already exists");
      expect(readFileSync(draft, "utf8")).toBe(edited);
      expect(readFileSync(screenshot, "utf8")).toBe("Andrew edited the screenshot.");

      const published = edited.replace("draft: true", "draft: false");
      writeFileSync(draft, published);
      await checkVisibility(true);
      expect(handoff().status).toBe(0);
      expect(readFileSync(draft, "utf8")).toBe(published);
    } finally {
      cwd.mockRestore();
      vi.resetModules();
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
