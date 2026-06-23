---
name: demand-signal
description: Read the results of a published test, weigh the engagement and action signals against the brief's pre-set thresholds, and recommend pursue / iterate / kill. Use after a post has had time to collect data.
---

# Demand Signal

Turns raw post metrics into a decision. The brief already defined what success means — this skill
holds the test to that definition instead of rationalizing whatever happened.

## When to use
- A published post has had enough time to accumulate meaningful data.
- You need a go/no-go readout on an idea or a comparison across angles.

## Inputs
- The experiment's `brief.md` (for the pre-set thresholds and riskiest assumption).
- The `publish.md` record (post URL, CTA link).
- Platform metrics + CTA/landing-page conversions for the attribution link.

## Signal hierarchy (strongest first)
1. **Action** — CTA clicks, waitlist signups, "where do I buy this" comments. This is demand.
2. **Save / share** — intent to return or to spread.
3. **Watch-through / retention** — especially the 3-second hold and average view duration.
4. **Likes / follows** — weakest; context, not conclusion.

## How to judge
- Compare against the brief's **pre-set thresholds**, not against vibes or a single big number.
- **Separate content performance from product demand.** High retention + zero CTA action =
  good content, weak product (or wrong CTA). Low retention = the hook failed, the product is
  still untested — iterate the angle before judging the idea.
- Note which **angle** won when multiple were posted; that's a learning regardless of the verdict.
- State the verdict against the **riskiest assumption**: did this test actually challenge it?

## Output
A short readout appended as `result.md`: the numbers that mattered, the verdict
(**pursue / iterate / kill**), the reason, and the single most useful learning for the next test.
If "iterate", say *what* to change (usually the hook/angle) and hand to `/iterate`.
