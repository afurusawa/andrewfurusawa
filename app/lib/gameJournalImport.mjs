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
import remarkParse from "remark-parse";
import { unified } from "unified";
import { AUTO_BATTLER_SERIES_MARKER } from "../config/blogSeriesMarker.mjs";

const markdownParser = unified().use(remarkParse);
const siblingEntry = /^(?:\.\/)?(\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*)\.md(?=#|$)/;

export function rewriteSiblingJournalLinks(markdown) {
  const edits = [];

  function visit(node) {
    const match = (node.type === "link" || node.type === "definition") && siblingEntry.exec(node.url);
    if (match) {
      const start = node.children?.at(-1)?.position.end.offset ?? node.position.start.offset;
      const end = node.position.end.offset;
      const tail = markdown.slice(start, end);
      const opening = (node.type === "link" ? /\]\(\s*<?/ : /\]:\s*<?/).exec(tail);
      const offset = opening && opening.index + opening[0].length;
      if (offset !== null && tail.startsWith(match[0], offset)) {
        edits.push({ start: start + offset, end: start + offset + match[0].length, slug: match[1] });
      }
    }
    node.children?.forEach(visit);
  }

  visit(markdownParser.parse(markdown));
  for (const { start, end, slug } of edits.reverse()) {
    markdown = markdown.slice(0, start) + "/blog/" + slug + markdown.slice(end);
  }
  return markdown;
}

export function importJournal(entryPath, summary, portfolioRoot = process.cwd()) {
  const slug = basename(entryPath, ".md");
  const date = /^\d{4}-\d{2}-\d{2}(?=-[a-z0-9]+(?:-[a-z0-9]+)*\.md$)/.exec(basename(entryPath))?.[0];
  const parsedDate = new Date(date);
  if (!date || Number.isNaN(parsedDate.valueOf()) || parsedDate.toISOString().slice(0, 10) !== date) {
    throw new Error("Expected a journal filename like 2027-01-01-burst.md.");
  }

  const posts = resolve(portfolioRoot, "content", "blog");
  const draft = join(posts, slug + ".md");
  if (existsSync(draft)) return "Already exists";

  const [heading, ...lines] = readFileSync(entryPath, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/);
  const title = /^#\s+(.+)$/.exec(heading)?.[1].trim();
  const source = lines.join("\n").trim();
  if (!title || !source) throw new Error("Expected a journal title and body.");

  const images = new Set();
  const body = rewriteSiblingJournalLinks(source).replace(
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
    series: AUTO_BATTLER_SERIES_MARKER,
    draft: true,
  });

  mkdirSync(posts, { recursive: true });
  const staging = mkdtempSync(join(posts, ".journal-import-"));
  const assets = resolve(portfolioRoot, "public", "blog", slug);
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
