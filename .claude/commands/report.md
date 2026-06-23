---
description: Read a published test's results and return a pursue / iterate / kill verdict.
argument-hint: <experiment folder or idea slug>
---

# /report

Produce the demand readout for: **$ARGUMENTS**

1. **Locate the experiment** and read `brief.md` (thresholds) and `publish.md` (post + CTA link).
2. **Analyze** — delegate to the `growth-analyst` agent (skill: `demand-signal`). Pull metrics
   and CTA conversions, weigh signals strongest-first, separate content performance from product
   demand.
3. **Deliver the verdict** — write `result.md`: the numbers that mattered, **pursue / iterate /
   kill**, the reason measured against the riskiest assumption, and the single biggest learning.
4. **Route next step** — if iterate, summarize the change and point to `/iterate`. If kill,
   note why so the same dead end isn't retested. If pursue, state what stronger test comes next.
