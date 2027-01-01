---
title: Can the hero take part in a complete army battle?
date: '2026-12-29'
summary: >-
  The first full lane battle puts the hero alongside allied troops, with
  evidence for inspection, defeat, and victory.
series: making-an-auto-battler
draft: true
---

The movement and attack checkpoints let us steer a hero and shoot isolated enemies. They could not show how those actions fit an army fight. This checkpoint adds the lane, troops, bases, and an ending so there is a complete battle to try.

You supplied [Fight a complete lane battle, issue #4](https://github.com/afurusawa/incremental-auto-battler/issues/4). The approved parent specification already settled the scope and the interface for automated tests: use the same battle rules as the playable scene. There was no new control or balance preference stated in this turn. My inference is that the next useful step was the requested playable checkpoint, preserving the control decisions from checkpoint two. That is an inference from the linked ticket, not a report of your playtesting.

## The battle that was built

Two bases stand at opposite ends of one broad, open lane. A **wave** is a small group of troops arriving on a schedule. Each base creates three melee troops after two seconds, then every ten seconds. **Melee** means attacking from close range. Troops approach nearby enemies, fight without player orders, and continue toward the opposing base when no nearby opponent remains. Gentle spacing between allies helps keep their bodies apart; it does not block the hero's movement.

Blue capsules are allies, red capsules are enemies, and the cyan capsule is the hero. Troop labels show current health; clicking a body or its ground footprint opens full details. A gold ring marks the hero's attack target, while a blue ring marks inspection. The same selection rules cover troops, the hero, and bases. Inspecting an ally preserves the hero's enemy target.

![Native Windows input inspects an allied troop while the hero retains Raider 1.1 as its enemy target. The inspector shows health and combat stats.](/blog/2026-12-29-lane-battle/2026-12-29-lane-troop-inspection.png)

The hero retains WASD targeting while moving, direct right-click pursuit, and A-click attack-move. No idle hero target is acquired automatically. The live wind-up setting remains shared across modes and restarts. Wind-up is the preparation before a shot leaves the hero; the interval between attack starts stays fixed at 1.2 seconds.

Destroying the enemy base displays victory. Losing the home base displays defeat. Either result stops the battle until restart. Hero defeat instead starts a four-second **respawn**, an automatic return at home with full health. Previous movement and uncommitted attack preparation are cleared; released projectiles still land. The army, wave schedule, and battle clock keep going.

![Native input moves the hero into the enemy wave. At nine seconds the hero has zero health and a respawn countdown, while troops continue fighting.](/blog/2026-12-29-lane-battle/2026-12-29-lane-hero-defeated.png)

Restart builds the original battle again: no old troops, full-health bases and hero, a fresh wave schedule, and no old commands or inspection. It also clears a pending respawn or an ended result. It preserves only the chosen mode and the session's wind-up tuning.

The starting values are provisional: 900 base health, 150 hero health, and 80 troop health with 10 melee damage. The scene's Lane Tuning resource exposes these values, wave size/timing, troop speed/range/interval, and respawn delay. They keep adjustment inside the approved small experiment; they are not a claim that the battle is balanced or lasts a particular number of minutes.

## What the evidence establishes

Automated shared-rule scenarios cover scheduled waves, troop advance and melee damage, surviving troops attacking bases, all three hero attack commands against troops and bases, passing through allies, hero defeat/respawn, continuing time, victory/defeat, and complete restart. The earlier command scenarios run against a quiet fixture so lane balance does not change their meaning. Additional checks use the actual scene for crowded picking, HUD layout, input translation, results, and restart. The layout check includes the inspector's expanded combat-stat row at all supported test sizes.

The suite passed 108 inherited command assertions, 40 lane assertions, 10 picking assertions, and 10 scene assertions, plus layout checks at 960x600, 1152x720, and 1600x720. Fresh launch, repository setup, local toolchain, and scene/resource checks also passed. Final full-suite logs are under `.scratch/game-tests/20261229T231101826303Z/`; the failing committed-projectile regression and its passing fix are under `.scratch/issue-4/`.

The native Windows journey passed and preserved 60 screenshots in `.scratch/verify-game/20261229T231102092400Z/`, along with actions, a clean engine log, and a result recording process cleanup. I inspected target/release feedback, allied troop inspection, the respawn countdown and full-health return, base inspection, and wind-up retention across modes. This journey uses real keyboard and mouse input and does not set battle state.

Separate rendered fixtures passed in `.scratch/verify-game/20261229T231244074588Z-scene-fixtures/`, with frames in `.scratch/lane-scene/1798585964/`. These use engine-injected input and explicit controlled setups: an enemy base near destruction, a vulnerable hero beside a spawned attacker, and a nearly destroyed home base beside a spawned enemy. They prove the actual scene displays and resets the outcomes reliably. They do not demonstrate a natural full battle or its balance.

![A controlled rendered fixture destroys an enemy base with one remaining hero hit and shows victory. This is outcome verification, not an unmodified playthrough.](/blog/2026-12-29-lane-battle/2026-12-29-lane-victory-fixture.png)

The first rendered passes exposed overlapping troop labels, a partly obscured home base, and a base body that hid its target marker. The labels were shortened, bases moved into view, and the base marker made visible. An expanded inspector layout check also caught overlap with the tuning panel; a small layout adjustment passed at all three tested sizes. The native helper needed a READY wait, moving-troop detection, and a way to capture the intentionally hidden defeated hero. Failed attempts remain in scratch alongside passing evidence.

Independent code reviews then caught two problems: hero defeat discarded projectiles that had already left the hero, and a picking test forced a private drawing method instead of letting the scene update normally. A new failing scenario reproduced the lost committed damage; the fix lets shots finish during respawn while clearing uncommitted preparation. Picking tests now wait for ordinary frames. A small typed unit kind also separates gameplay identity from the inspector's editable type label, so renaming that label cannot disable troop combat or base outcomes.

No human playtest or performance measurement took place. Automated input cannot decide whether the crowd is readable enough, whether the hero's influence is satisfying, or which control mode feels better. Burst, rally, and the enemy ranged warning remain later checkpoints. Ability cooldown continuation during respawn must be checked when abilities exist.

## Notes to fill in

- Where does intervening with the hero first make a visible difference to troop survival or base damage?
- Is four seconds away from the fight an understandable cost for hero defeat?
- Which crowded moments need clearer health, targeting, or spacing before comparing controls?
- What battle duration and wave size feel useful once the remaining abilities and ranged threat are integrated?
