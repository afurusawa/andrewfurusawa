---
title: How quickly should an attack start?
date: '2026-12-29'
summary: >-
  Adding an editable attack wind-up and checking that the setting survives a
  restart.
series: making-an-auto-battler
draft: true
---

> Recorded from the user's feedback and the implementation checks on 2026-12-29.

The user found the hero's 0.4-second wind-up slow and asked whether it was separate from the attack interval. Wind-up is the preparation before a projectile leaves the hero. The attack interval controls the time between attack starts, including that preparation. Shortening preparation makes a ready attack respond sooner while keeping the same sustained attack frequency at a fixed setting.

The user chose a 0.15-second default and asked to adjust it for comparison. The new **Wind-up** field below unit details accepts 0.00–1.20 seconds in 0.01-second steps. Typing a value and pressing Enter confirms it; the arrows provide small adjustments. The header reflects the value. **Reset to 0.15s** restores the default. The setting applies in both movement modes and remains selected across restarts during the session. Reopening the game restores 0.15 seconds.

Changes apply when an attack begins. An attack already preparing keeps its scheduled release, and editing the field preserves the next permitted attack start. The interval remains 1.2 seconds. Keyboard movement and gameplay shortcuts are suspended while typing; Enter confirms the value and returns keyboard control to gameplay. Clicking the map also ends editing.

![The default wind-up is 0.15 seconds, with a numeric field and reset button beneath unit details.](/blog/2026-12-29-windup-tuning/2026-12-29-windup-default.png)

![After editing to 0.40 seconds, restarting and selecting Right-click retains the tuning value in the field and header.](/blog/2026-12-29-windup-tuning/2026-12-29-windup-edited.png)

The shared battle scenarios pass 108 assertions, including default timing, zero wind-up, longer preparation, the fixed attack interval, a pending attack during a live edit, retained settings, and valid bounds. Fresh launch, import, scene smoke, and HUD checks pass at three window sizes. An added overlap check caught the tuning panel touching the controls at the smallest size; the compact panel now fits.

A separate Godot input journey typed 0.4 into the actual numeric field, confirmed it with Enter, restarted, changed modes, and activated reset. It reported zero failures and captured the rendered game viewport. Its script, four images, and clean engine log are preserved in `.scratch/windup-ui/` and `.scratch/verify_windup_ui.gd`. These are engine-injected input checks and rendered viewport captures. The native Windows helper could not obtain foreground focus in two attempts and stopped before sending input; both failed runs are preserved under `.scratch/verify-game/20261229T151200436612Z/` and `.scratch/verify-game/20261229T151209389911Z/`. Native desktop interaction remains unverified for this change. Human playtesting and performance measurements have not been performed.

The user can now compare the timings in the playable encounter. The larger unit selection area was subsequently implemented in [the unit picking follow-up](/blog/2026-12-29-unit-picking).

## Notes to fill in

- Does 0.15 seconds make attack-move respond soon enough?
- Which timing feels best while moving with WASD?
- Is the difference between preparation and attack frequency clear in play?
