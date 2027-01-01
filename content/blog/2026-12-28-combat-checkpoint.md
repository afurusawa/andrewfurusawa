---
title: How should each control mode issue attacks?
date: '2026-12-28'
summary: >-
  How WASD and right-click modes handle target selection, attack orders, and
  attack-move.
series: making-an-auto-battler
draft: true
---

> Reconstructed from the user's issue request, later control clarifications, and the automated and rendered checks completed on 2026-12-28. No human playtest has been done.

The wind-up was subsequently shortened to 0.15 seconds and made adjustable; see [the December 29 tuning entry](/blog/2026-12-29-windup-tuning). The timings and evidence below record the earlier checkpoint.

## The question

How can the hero attack without forcing the player to stop moving and fire in little steps? That matters because the player needs to steer and make combat choices while the rest of the army will eventually fight on its own.

You first asked for [Shoot enemies and stutter step](https://github.com/afurusawa/incremental-auto-battler/issues/3), but then asked to change the control style completely. You clarified that WASD should let you left-click a unit to inspect it and select it as the attack target, with the hero attacking whenever it is in range, even while moving. Right-click should use familiar RTS commands: left-click inspects, right-clicking an enemy follows and attacks, right-clicking ground moves without attacking along the route, and A plus a left-click gives an attack order. The title and behavior of issue #3 were updated to [Attack and move in both control modes](https://github.com/afurusawa/incremental-auto-battler/issues/3), and the parent [first-playable specification](https://github.com/afurusawa/incremental-auto-battler/issues/1) was updated too.

## The chosen controls

In WASD mode, stopping does not choose a nearby enemy. Left-clicking a visible enemy inspects it and sets it as the hero's attack target, even when it is too far away to attack. The target stays selected through range loss until it dies or the player chooses another enemy. The hero attacks it while moving whenever it is in range, but does not chase it. An ally can be inspected without replacing the attack target. Clicking empty ground clears the details panel while leaving the attack target alone. Right-click has no command in this mode, and A still moves left.

In Right-click mode, left-clicking a visible unit only opens its details. Right-clicking an enemy gives a **direct attack order**: the hero follows the enemy, stops at attack range, and attacks automatically. It follows again if the enemy moves outside range while still gameplay-visible. Death or a visibility break cancels the order and stops the hero. The order does not resume if visibility returns. Being off-screen by itself does not break visibility. Fog, invisibility, terrain obstruction, and disjoint abilities do not exist in this encounter; they can report visibility breaks once implemented.

Right-clicking ground gives a plain movement order. The hero does not attack units it passes. Pressing A arms one left-click. Clicking ground gives an **attack-move** order, which follows the route, stops to attack the nearest visible enemy in range, and resumes after that enemy dies or leaves range. Clicking an enemy gives a direct attack order. Escape cancels an armed A command; right-click cancels it and performs the right-click command.

The minimum unit details are name, type, team, and current/max health. A gold ring shows the attack target; a blue ring shows an inspected unit when it is not already the target. The inspector keeps selection useful even when the enemy is not in attack range.

Both modes use the same 7.5 metre range, 0.4-second wind-up, 1.2-second minimum attack interval, and 25 damage. Moving or changing orders cannot shorten the interval. WASD movement does not cancel a selected target's wind-up. A committed attack shows a gold release flash and a travelling projectile.

When Q/E abilities are added, ability preview and A attack-move will be mutually exclusive. The newest click-command mode replaces the other without spending a cooldown.

![In WASD mode, Enemy C is selected beyond range while the unit inspector shows its type, team, and health.](/blog/2026-12-28-combat-checkpoint/2026-12-28-wasd-target-while-moving.png)

![In Right-click mode, left-clicking Enemy B shows details and the blue inspection ring without issuing an attack order.](/blog/2026-12-28-combat-checkpoint/2026-12-28-right-click-inspection.png)

![A plus a ground click arms attack-move; the hero then attacks the nearest enemy in range.](/blog/2026-12-28-combat-checkpoint/2026-12-28-attack-move.png)

## What the checks establish

The playable scene and automated scenarios use the same battle rules. `python3 scripts/test_game.py` passed its fresh launch and import checks, all 63 battle-rule assertions, HUD layout checks at three sizes, and a scene smoke run. Those assertions cover idle behavior, mode-specific inspection and targeting, WASD attacks while moving, direct pursuit and cancellation, ordinary movement without attacks, attack-move pause/resume, shared cadence, and restart.

The native Windows verifier used real keyboard and mouse input and passed 53 rendered interactions. It observed movement in all WASD directions, mode selection, restart, no idle auto-targeting, a WASD target attack while moving, right-click inspection and pursuit, movement without attacks, attack-move, direct A-click targeting, Escape cancellation, right-click override, visible release flashes, and health loss. It saved screenshots, actions, and a clean engine log under `.scratch/verify-game/20261229T075416563562Z/` and closed its own process. Two partial attempts stopped safely after the game window lost focus and preserved their evidence separately.

Headless scenarios and rendered input prove that the implemented rules and controls behave as specified. They do not determine whether either mode feels comfortable. Human playtesting has not been performed, and performance has not been measured. Full lane battles, fog of war, terrain visibility, invisibility, and Q/E ability behavior remain outside this checkpoint.

## Notes to fill in

- Does left-clicking an out-of-range enemy feel useful for both inspection and choosing a future target?
- Does right-click pursuit stop at a comfortable distance from the enemy?
- Is the A attack-move command easy to remember and cancel?
