---
title: Will later checkpoints preserve the revised controls?
date: '2026-12-29'
summary: >-
  Updating the spec and follow-up tickets so later checkpoints carry forward the
  revised controls.
series: making-an-auto-battler
draft: true
---

> Recorded from the user's request to update the remaining specification tickets on 2026-12-29. This was a documentation update.

The user approved the larger unit click areas and asked to make sure the other tickets reflected the change. That matters because later checkpoints add more selectable units and new uses for the same mouse buttons. Old acceptance criteria could bring back stationary shooting or make ability clicks compete with inspection.

Reviewed the parent specification and all seven child tickets. The completed movement-only checkpoint still describes its original scope correctly. The five remaining checkpoints now explicitly inherit the current control rules from [Attack and move in both control modes](https://github.com/afurusawa/incremental-auto-battler/issues/3): WASD attacks while moving, explicit right-click pursuit, ground movement without attacks, A-click orders, 0.9m selection footprints and overlap priority, and adjustable 0.15s default wind-up with a fixed interval between attack starts.

- [The lane battle](https://github.com/afurusawa/incremental-auto-battler/issues/4) carries these rules into troops and bases, with crowded-unit picking, allied inspection, and retained wind-up tuning.
- [Burst](https://github.com/afurusawa/incremental-auto-battler/issues/5) and [rally](https://github.com/afurusawa/incremental-auto-battler/issues/6) specify that ability preview and armed A are mutually exclusive. The newest command owns the next click. Clicks over units during preview confirm ground placement; a cancelling right-click gives the contextual ground move or enemy attack. Burst's obsolete stationary-fire requirement was removed.
- [The ranged threat](https://github.com/afurusawa/incremental-auto-battler/issues/7) preserves enlarged picking and permits WASD attacks during a dodge. Hero wind-up remains separate from enemy warning timing.
- [The control comparison](https://github.com/afurusawa/incremental-auto-battler/issues/8) now compares mode-specific targeting and attacks, crowded selection, and wind-up responsiveness. Its old stutter-stepping requirement was removed. Paired trials record and share the selected wind-up value so timing changes do not masquerade as movement-mode differences.

The [parent spec](https://github.com/afurusawa/incremental-auto-battler/issues/1) and local milestone plan were synchronized as well. Each edited GitHub issue was read back and compared with the intended body. Titles, states, labels, assignees, and blocking relationships were preserved. The original and revised bodies, dependency snapshots, and verification receipt are kept in `.scratch/spec-sync/`. No gameplay implementation or new gameplay verification was performed for this documentation change.

## Notes to fill in

- Does selection remain predictable once the lane contains moving crowds?
- Which wind-up values should be recorded for the eventual paired control comparison?
