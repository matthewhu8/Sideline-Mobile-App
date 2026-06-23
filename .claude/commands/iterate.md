---
description: Spin up the next variation of an existing experiment using what the last test taught.
argument-hint: <experiment folder or idea slug>
---

# /iterate

Create the next test for an existing experiment: **$ARGUMENTS**

Reuse the brief; change only what the data says to change. Most iterations are a new hook/angle,
not a new idea.

1. **Read the learning** — open the experiment's `brief.md` and `result.md`. Identify what the
   last test showed (failed hook? good content, no demand? wrong audience?).
2. **Decide the change** — usually a fresh angle via `hook-craft`; occasionally a sharper core
   function back in `idea-brief`. Keep the riskiest assumption and thresholds unless the data
   says they were wrong.
3. **Produce** the new variation via the `video-producer` agent into a new dated run inside the
   same experiment lineage (so iterations stay comparable).
4. **Stop at the approval gate**, same as `/test-idea`.

Goal: change one thing per iteration so the next result is interpretable.
