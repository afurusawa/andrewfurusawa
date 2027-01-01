---
title: WASD or click to move?
date: '2026-12-28'
summary: >-
  Testing WASD and right-click movement with the same hero and keeping both for
  the next checkpoint.
series: making-an-auto-battler
draft: true
---

> Reconstructed from your note about the movement discussion, the first playable plan, movement commit `d87c08d`, and a rendered verification run. The account of what you were weighing is inferred. Date: 2026-12-28.

## The question I was trying to solve

Both controls can move the hero. The harder question is what kind of control fits a hero in the middle of an army battle.

You described comparing movement in real-time strategy games, multiplayer online battle arenas, and action role-playing games. Those genre labels cover many control schemes. The prototype reduced the question to two actions: steer the hero with WASD, or right-click a spot and let the hero walk there. The army moves and fights on its own, so the control scheme decides how you join that fight.

My read is that you were asking which movement style makes it natural to step between attacks, dodge a threat, and aim an ability while keeping track of the army. The genre references helped frame the question. They did not settle it.

## Why I kept both controls

The first checkpoint includes WASD and right-click movement. WASD is the temporary default. Both modes start in the same place, use the same speed, and can restart. That gives you a fair first comparison without picking a permanent favorite before combat exists.

The screenshots show what the prototype can do. The first frame has the hero at its starting point. The WASD frame shows direct steering. The right-click frame shows the destination marker the hero will walk toward.

![The start scene with WASD selected and the hero on its gold marker.](/blog/2026-12-28-movement-checkpoint/2026-12-28-starting-scene.png)

![The hero moving with WASD.](/blog/2026-12-28-movement-checkpoint/2026-12-28-wasd-movement.png)

![Right-click mode with a destination marker on the ground.](/blog/2026-12-28-movement-checkpoint/2026-12-28-right-click-destination.png)

## What an agent could show

A scripted check sent keyboard and mouse input to the running game and saved screenshots. It showed that both modes respond to their inputs, ground clicks create destinations, and restart clears old movement orders.

That tells us the controls work in this scene. It does not tell us which one feels better in combat. There are no enemies or abilities in this checkpoint, and no human playtest has chosen a favorite yet.

## Notes to fill in

- When you compared RTS, MOBA, and ARPG movement, what did each style mean to you in practice?
- Before trying the prototype, did one control scheme already seem more appealing? Why?
- Once combat exists, what would make movement feel right while attacking, dodging, and helping troops?

## Evidence

The [first playable plan](../../planning/first-playable.md) calls for both modes to be compared in the same battle. The [movement checkpoint commit](https://github.com/afurusawa/incremental-auto-battler/commit/d87c08d) added the runnable scene. The rendered verification run passed and saved 20 screenshots under `.scratch/verify-game/`. Human playtesting and performance measurements have not been done.
