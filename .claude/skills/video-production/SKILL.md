---
name: video-production
description: Take a chosen hook/angle and produce a finished short-form video end to end — script, shot list/storyboard, AI generation of clips + voice/captions, and assembly into a publish-ready cut. Use after hook-craft.
---

# Video Production

Turns a chosen angle into a finished vertical short. Optimize for clarity and speed, not
cinematic polish — we are buying a demand signal, not winning an award.

## When to use
- An angle has been selected from `hooks.md` and we need an actual video.

## Stages

1. **Script** — write a tight short-form script (typically 15-40s).
   - Open on the hook *verbatim*. The first line earns the next.
   - Show the core function as early as possible (demo-first when you can).
   - End with one clear next step (the call to action the demand test depends on).
2. **Shot list / storyboard** — break the script into shots: visual, on-screen text, voiceover
   line, and rough duration per shot. This is the spec the generator follows.
3. **Generate** — produce assets via the provider adapters:
   - Video/image clips per shot, voiceover (or rely on captions), and burned-in captions.
   - Keep generations reproducible: record prompts/seeds/model per shot.
4. **Assemble** — cut clips to the storyboard timing, add captions, music bed, and CTA end card.
   Export vertical (9:16) by default.

## Principles
- **Provider-agnostic.** Call whatever video/voice tool is wired in through an adapter; never
  hard-depend on one vendor.
- **Captions always.** Most short-form is watched muted — the core function must read on screen.
- **Reproducible.** Store every prompt, seed, and model choice with the output so any cut can be
  regenerated or explained.
- **Cheap first.** Use the lowest-cost model that clears the bar; escalate only if a test warrants.
- **Stop at the gate.** Output is a draft cut for human approval — this skill never publishes.

## Output
Save assets and the final cut under `experiments/<date>-<idea-slug>/assets/` plus a
`production.md` recording shots, prompts, and provider/model used. Hand off to `publish`.
