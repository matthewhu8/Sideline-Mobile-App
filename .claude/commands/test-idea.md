---
description: Run the full idea-validation pipeline from a raw prompt to a publish-ready video draft.
argument-hint: <raw idea / product prompt>
---

# /test-idea

Kick off a new demand test for: **$ARGUMENTS**

Run the pipeline end to end, stopping at the human approval gate before anything posts.

1. **Set up the experiment folder:** `experiments/<today>-<idea-slug>/`.
2. **Concept + angles** — delegate to the `concept-strategist` agent (skills: `idea-brief`,
   `hook-craft`). Produce `brief.md` and `hooks.md`. Surface the recommended angles and confirm
   which to produce.
3. **Produce the video** — delegate to the `video-producer` agent (skill: `video-production`)
   for the chosen angle(s). Produce the draft cut + `production.md`.
4. **Stop at the gate.** Present the draft cut, caption, and CTA for human approval. Do **not**
   run `publish` automatically.

When approved, the human (or a follow-up) runs the `publish` skill, then `/report` once data is in.
