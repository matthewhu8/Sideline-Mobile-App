---
name: idea-brief
description: Turn a raw human prompt or rough product idea into a structured, testable brief — audience, the single core function, the value, and what result would validate or kill it. Use at the very start of testing any new idea.
---

# Idea Brief

Convert messy human words into a one-page brief that the rest of the pipeline can act on.
The goal is not to make the idea sound good — it's to make it **testable**.

## When to use
- A new product/app idea arrives as a loose prompt, voice note, or sentence.
- An existing idea needs to be sharpened before scripting content.

## What to produce
A brief with exactly these fields. Keep each to one or two lines.

- **Idea (one sentence):** what the product is, in plain language.
- **Core function (the ONE thing):** the single most important thing it does for the user.
  If you list more than one, you haven't found it yet.
- **Who it's for:** the specific person who feels the pain. Not "everyone".
- **The pain / desire:** what's broken or wanted today, in their words.
- **Why now / why care:** the reason this stops a thumb mid-scroll.
- **Riskiest assumption:** the belief that, if false, kills the idea. This is what the test targets.
- **Validation thresholds:** define BEFORE testing →
  - *Pursue if:* (e.g. >X waitlist signups / >Y% save rate)
  - *Iterate if:* (engaged but no action)
  - *Kill if:* (no signal after N posts)

## How to think
- Push the human to one core function. Ambiguity here poisons every downstream stage.
- Phrase the pain the way the target user would say it, not in product language.
- The riskiest assumption is usually "people want this enough to act", not "we can build it".

## Output
Save as `experiments/<date>-<idea-slug>/brief.md`. This brief is the input to `hook-craft`.
