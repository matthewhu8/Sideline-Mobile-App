---
name: publish
description: Package an approved video for a target platform (caption, hashtags, CTA link, posting time) and publish it after a human approval gate. Also records the post so its results can be tracked. Use after video-production.
---

# Publish

Packages and posts an approved cut, then registers it for measurement. Publishing is the one
place the pipeline touches the outside world, so it is deliberate and gated.

## When to use
- A final cut exists and is ready to go public.

## Hard rule: human approval gate
Never post without explicit human sign-off on the final cut **and** the caption/CTA.
Generation is automated; publishing is a confirmed action. If approval is missing, stop and ask.

## What to produce
- **Caption** — short, native to the platform, reinforces the core function and the CTA.
- **Hashtags / discovery tags** — relevant, not spammy.
- **CTA destination** — the trackable link (waitlist/landing page) that turns views into a
  demand signal. Use a unique link/UTM per experiment so results are attributable.
- **Platform + format check** — aspect ratio, length, and caption limits for the target platform.
- **Post** — publish via the platform adapter (or hand a ready-to-post package to the human).

## Principles
- **One trackable CTA per post.** Without it, you measured attention, not demand.
- **Unique attribution per experiment** so two tests never blur together.
- **Platform-native packaging.** A caption that reads like an ad suppresses organic reach.
- **Provider-agnostic.** Posting goes through a swappable platform adapter.

## Output
Write `publish.md` to the experiment folder with: platform, post URL/ID, caption, CTA link,
and timestamp. This record is what `demand-signal` reads to pull results.
