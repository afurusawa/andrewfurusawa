import {
  copyFileSync,
  existsSync,
  linkSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import matter from "gray-matter";

function importJournal(entryPath, summary) {
  const slug = basename(entryPath, ".md");
  const date = /^\d{4}-\d{2}-\d{2}(?=-[a-z0-9]+(?:-[a-z0-9]+)*\.md$)/.exec(basename(entryPath))?.[0];
  const parsedDate = new Date(date);
  if (!date || Number.isNaN(parsedDate.valueOf()) || parsedDate.toISOString().slice(0, 10) !== date) {
    throw new Error("Expected a journal filename like 2027-01-01-burst.md.");
  }

  const posts = resolve("content", "blog");
  const draft = join(posts, slug + ".md");
  if (existsSync(draft)) return "Already exists";

  const [heading, ...lines] = readFileSync(entryPath, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/);
  const title = /^#\s+(.+)$/.exec(heading)?.[1].trim();
  const source = lines.join("\n").trim();
  if (!title || !source) throw new Error("Expected a journal title and body.");

  const images = new Set();
  const body = source.replace(
    /^(!\[[^\]\n]*\]\()\.\.\/images\/([a-z0-9][a-z0-9._-]*\.(?:png|jpe?g|webp))(\))$/gim,
    (_, opening, filename, closing) => {
      images.add(filename);
      return opening + "/blog/" + slug + "/" + filename + closing;
    },
  );
  const markdown = matter.stringify("\n" + body + "\n", {
    title,
    date,
    summary,
    series: "making-an-auto-battler",
    draft: true,
  });

  mkdirSync(posts, { recursive: true });
  const staging = mkdtempSync(join(posts, ".journal-import-"));
  const assets = resolve("public", "blog", slug);
  let createdAssets = false;
  try {
    const stagedPost = join(staging, "post.md");
    writeFileSync(stagedPost, markdown);

    if (images.size) {
      const sourceImages = resolve(dirname(entryPath), "..", "images");
      for (const filename of images) {
        copyFileSync(join(sourceImages, filename), join(staging, filename));
      }
      mkdirSync(dirname(assets), { recursive: true });
      mkdirSync(assets);
      createdAssets = true;
      for (const filename of images) {
        linkSync(join(staging, filename), join(assets, filename));
      }
    }

    // Publish the complete file atomically and let the filesystem reject an existing draft.
    linkSync(stagedPost, draft);
    return "Created draft";
  } catch (error) {
    if (createdAssets) rmSync(assets, { recursive: true });
    if (error.code === "EEXIST" && existsSync(draft)) return "Already exists";
    throw error;
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}

try {
  const [entryPath, summary, ...extra] = process.argv.slice(2);
  if (!entryPath || !summary?.trim() || extra.length) {
    throw new Error('From the portfolio root, run: node scripts/import-game-journal.mjs <journal-entry.md> "<summary>"');
  }
  console.log(importJournal(entryPath, summary.trim()) + ": " + basename(entryPath));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
