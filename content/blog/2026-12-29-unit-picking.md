---
title: Can the units be easier to click?
date: '2026-12-29'
summary: >-
  Making units easier to select while keeping clicks on a visible unit precise
  when targets overlap.
series: making-an-auto-battler
draft: true
---

> Recorded from the user's request for a larger selection area and the follow-up implementation on 2026-12-29.

The user asked whether a larger click area could be a cylinder around each unit, about the size of the blue ring. After the wind-up tuning change, the proposed next step was to match that ring's footprint and give direct body clicks priority when areas overlap. The user asked to continue with that step. My inference is that missing a small unit while trying to inspect or attack it makes the controls feel less responsive, independently of attack timing.

The unit now accepts clicks on its body and anywhere inside a circular ground footprint with a 0.9-metre radius. The blue inspection ring and click footprint share their radius. The footprint remains active when the ring is hidden. Left-click inspection, WASD target selection, right-click attack orders, and A-click direct orders all use this same rule.

If a click hits a body, that hit takes priority over nearby ground footprints. When bodies overlap, the body nearest the camera wins. When only footprints overlap, the nearest unit center on the ground wins. Invisible units do not intercept clicks. Clicking beyond all footprints still produces an ordinary ground action. The larger click area does not enlarge attack range or add movement collision.

The scene checks the click against the capsule-shaped unit body and against the ring's ground circle. This keeps selection independent of movement collision and works with the existing fixed camera without adding a physics selection volume.

![A click 0.8 metres beside Enemy A selects it for inspection, inside the 0.9-metre footprint and beyond the old narrow rectangle.](/blog/2026-12-29-unit-picking/2026-12-29-selection-footprint.png)

![In an overlapping-unit test, clicking Enemy B's body selects B even though a neighboring footprint is closer.](/blog/2026-12-29-unit-picking/2026-12-29-selection-body-priority.png)

`python3 scripts/test_game.py` passes all 108 battle assertions plus 10 new scene-input assertions, fresh launch, import, layout at three window sizes, and scene smoke checks. The picking scenarios send mouse events through the playable scene using the real camera projection, then inspect the resulting inspection and attack orders. They cover clicks inside and outside the enlarged area, all target commands, body priority, nearest footprints, frontmost bodies, and invisible units.

The same picking journey passed with the renderer active and saved five viewport images in `.scratch/picking-ui/`. The clean run log is `.scratch/picking-rendered.log`; the checked-in `game/tests/test_picking.gd` records the click positions and overlapping-unit fixtures. All six GDScript files compile. These are engine-injected input checks and rendered viewport captures. The native Windows helper stopped before sending input because it could not retain foreground focus; that failed run and its cleanup result are preserved in `.scratch/verify-game/20261229T152432735204Z/`. Native desktop verification remains incomplete. Human playtesting and performance measurements have not been performed.

## Notes to fill in

- Does clicking beside the body now feel forgiving enough?
- Does the priority rule select the unit you expect in a crowded group?
- Which wind-up value feels best when using the larger click area?
