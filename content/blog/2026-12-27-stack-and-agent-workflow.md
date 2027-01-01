---
title: Choosing Godot for agent-driven development
date: '2026-12-27'
summary: >-
  Why I chose Godot and set up a workflow for agents to test the game before
  building it out.
series: making-an-auto-battler
draft: true
---

> Reconstructed from the engine discussion in the early planning session and setup commit `8684e69`. The account of what I was weighing is inferred from my questions. Date: 2026-12-27.

## The problem I was trying to solve

I had a game idea. Now I needed an engine that I could build with, and that agents could help me test. [The game idea started with a hero and an army battle](/blog/2026-12-24-hero-army-idea). I asked, "What engine would you recommend for this, especially with large language models, or LLMs, doing most of the coding?" I was comparing a stylized 3D army game with a simpler 2D look. I wanted to keep art costs and animation demands under control.

## What I asked

The first answer favored Unity because its art tools and multiplayer services looked more integrated. I followed up with, "Would Godot work just as well for the 3D version?" I added that a headless simulation sounded important for testing many scenarios.

Headless means the game runs without drawing a window. My interest was not only in launching the project from a script. I wanted agents to run battle situations repeatedly and give me evidence about what happened.

## Why I leaned toward Godot

Godot saves scenes, which describe objects and settings in a game, as readable text files. It can also run from the command line without graphics. That seemed easier for agents to edit and check than relying on a person to click through an editor. The plan was to share the battle rules between the visible game and a scenario runner. A scenario runner starts a battle with known units and actions, then reports the result.

The tradeoff was multiplayer setup. Unity looked more ready for connecting players. Godot could support co-op, but we would need to choose a way for friends to connect. I decided the agent-friendly test loop mattered more for the first prototype.

For the art, I leaned toward simple stylized 3D. A character rig is the skeleton and joints that animations move. Reusing one rig across many troops might save work. Chunky shapes and team colors could keep battles readable without detailed models. That was a production guess, not proof that 3D would be cheaper. I still needed to try an asset and see how much cleanup its animations took.

I also asked whether Godot could handle hundreds of units, perhaps up to 1,000. The answer was that it was plausible, not proven. Animation, targeting, movement, and network updates all add work. I kept the crowd size as a design goal and left the exact speed target for a benchmark on the hardware I plan to support.

## What headless could and could not do

I hoped headless runs would let agents test more battles without spending time drawing them. I learned that headless does not mean faster than real time. It removes rendering, but some physics-dependent runs still need real-time pacing if they are to test the same behavior. The physics step is the amount of game time Godot advances in one update. A random seed, the starting value for random choices, may not reproduce every physics result by itself.

That changed the tool question. I did not only need a way to hide graphics. I needed to learn which battle rules could run in fast, repeatable scenarios, and which physics or visual behavior still needed a real-time run. Agents can count outcomes and catch rule errors. I still have to judge whether a fight looks clear or feels good.

## Why I set up the agent workflow first

Before game code, I asked to install the workflow and skills. I already use Matt's process for shaping ideas, resolving open questions, writing specifications, and splitting work into tickets. Reusing it meant I could focus on this game's decisions instead of inventing a new routine. I chose Godot skills from the GameDev Skills library already used in Sphere Battle. Skills are short instruction sets for a specific job. I also chose pstack's verification skills, which show agents how to test real actions and save evidence. The project-specific `verify-game` instructions would wait until a scene could run.

I wanted agents to save time by writing code, building small tools, and running experiments. The tool ideas included a battle sandbox, scenario runner, animation checks, and later performance or network tests. The plan was to add a tool when it answers a real question, while keeping the same battle rules underneath.

The repository pins the engine and skill versions. GitHub Issues hold the approved work in small checkpoints. Codex and Claude Code, the two coding agents, use the same project instructions. A new session can start from the same setup.

## Notes to fill in

- Which physics behavior did you mean when you learned that some simulations cannot run faster than real time? Name the specific constraint.
- Which reason mattered most when you chose Godot: agents editing text files, headless scenarios, the art plan, or something else?
- Which tool did you most want to build first, and what repeated problem would it solve?

## Evidence

The setup appears in commit [`8684e69`](https://github.com/afurusawa/incremental-auto-battler/commit/8684e69e33f54954a221be25f1a48eb7bbf1f008) and [`tools/toolchain.json`](../../../tools/toolchain.json). The [early planning session](https://app.t3.codes/threads/da8a936d-c159-4b7e-8c92-a9edcabd1e7b/edcc9345-d4e5-4055-9909-01f86d4b0f2d) records the questions and the engine comparison. No crowd benchmark or physics speed test had been run.
