import { basename } from "node:path";
import { importJournal } from "../app/lib/gameJournalImport.mjs";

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
