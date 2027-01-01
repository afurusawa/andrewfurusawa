import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { vi } from "vitest";

export async function withBlogFixture(check: () => Promise<void>) {
  const root = mkdtempSync(join(tmpdir(), "blog-series-"));
  const directory = join(root, "content", "blog");
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "first-checkpoint.md"), `---
title: First checkpoint
date: 2026-09-01
summary: The first playable battle.
series: making-an-auto-battler
---

The units can fight.
`);
  writeFileSync(join(directory, "second-checkpoint.md"), `---
title: Second checkpoint
date: 2026-09-08
summary: Tracking damage between rounds.
series: making-an-auto-battler
---

Damage now carries over.
`);
  writeFileSync(join(directory, "draft-checkpoint.md"), `---
title: Draft checkpoint
date: 2026-09-15
summary: Working notes.
series: making-an-auto-battler
draft: true
---

A work in progress.
`);
  writeFileSync(join(directory, "other-writing.md"), `---
title: Other writing
date: 2026-09-10
summary: Notes on the portfolio.
---

Some unrelated writing.
`);

  vi.resetModules();
  const cwd = vi.spyOn(process, "cwd").mockReturnValue(root);
  try {
    await check();
  } finally {
    cwd.mockRestore();
    vi.resetModules();
    rmSync(root, { recursive: true, force: true });
  }
}
