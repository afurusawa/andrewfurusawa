---
title: How will a completed review be visible?
date: '2026-12-30'
summary: >-
  Independent spec and standards reviews, verified findings, and
  revision-specific completion evidence
series: making-an-auto-battler
draft: true
---

The retrospective found that later changes could be handed back without a recorded independent review. The user asked how Matt Pocock, Lauren Tan, and other engineers approach review, then authorized implementing a process with fresh reviewers, evidence for findings, and review of substantive fixes.

The repository now has one review procedure in `docs/agents/review.md`, reached from the working agreement and delivery workflow. One reviewer compares changes to the accepted spec; another checks documented standards and maintainability. Reviewers receive the actual changes and context, and the implementing agent verifies findings before fixing them. Behavior bugs need reproduction evidence when feasible; design concerns explain their maintenance cost and remain labeled as judgment calls.

Each task records its exact reviewed commit, reviewer identities, findings and dispositions, checks, and remaining gaps in `docs/reviews/`. A later code or instruction change gets a new review; committing the review result itself does not create an endless review requirement. Ticket completion follows authorized delivery to `main` and retains unfinished human acceptance work.

This change uses repository-owned instructions and existing review tools. The checkout already contains lane-battle commits and unrelated skill/lockfile edits from another task. Those edits are outside this change. Two fresh reviewer agents independently checked the procedure's committed diff: Standards and Spec both returned no findings. The [review record](../../reviews/2026-12-30-review-process.md) identifies the exact revision, reviewers, scope, and evidence.

At the time this review-process change was recorded, setup validation failed because three lockfile entries lacked matching pinned `ref` fields. The user then asked to fix and publish that setup issue. The lock entries now have matching refs, use the repository's default symlink install mode, and include the `retro-explain` content pinned by its hash. The standard setup check passes. See the [lockfile review record](../../reviews/2026-12-30-skill-lockfile.md). No gameplay checks or human playtests were needed for this setup change.

## Notes to fill in

- Do future review reports identify useful problems with enough evidence to act on?
- Which recurring findings can be eliminated through code structure or automated checks?
