# Idea-Tester — Project Context

Cheaply validate demand for consumer product/app ideas by publishing **fully AI-generated
organic content** (mostly short-form video) and measuring how real audiences respond.

The whole system exists to answer one question per idea, fast and for almost no money:
**do people actually want this?**

## What we are building

A smooth pipeline from raw human words to posted content:

```
raw idea  ->  testable concept + hook  ->  script  ->  AI video  ->  publish  ->  demand signal  ->  decide
```

Each stage is a skill/agent. Commands chain them. The output of one run is a single
**experiment**: an idea, the content we made for it, where we posted it, and what happened.

## Business principles (these drive every decision)

- **Speed over polish.** A "good enough" test posted today beats a perfect one next week.
  We are buying information, not shipping a product.
- **One core function per test.** Every piece of content must communicate the product's single
  most important value. If a viewer can't tell what it does, the test tells us nothing.
- **The hook earns the test.** The first 1-3 seconds decide everything. Most of the thinking
  goes into the hook and the angle, not the production quality.
- **Organic, not ads.** We are testing whether content about the idea spreads on its own.
  Paid distribution is a different (later) question.
- **Every idea is a falsifiable experiment.** Before posting, write down what result would mean
  "pursue", "iterate", or "kill". Decide against that, not against vibes.
- **Cheap by default.** Prefer the lowest-cost model/tool that clears the quality bar for a test.
  Cost per validated idea is a metric we care about.
- **Volume beats precision.** We win by testing many ideas and many angles per idea, not by
  perfecting one. Make the pipeline repeatable so testing #50 is as easy as #1.

## How demand gets validated

A test is a signal, not proof. Weigh signals roughly in this order:

1. **Action signals** — clicks to a landing page / waitlist signups / comments asking "where to buy".
2. **Save / share** — the viewer wants it later or wants someone else to see it.
3. **Watch-through / retention** — they cared enough to keep watching.
4. **Likes / follows** — weakest; cheap to give, easy to misread.

Define the threshold *before* the test. A viral video with zero waitlist signups is a signal the
content worked and the product didn't.

## Technical principles (globally true for this repo)

- **Every experiment is reproducible.** Store the inputs (prompt, brief, script), the generated
  artifacts, the publish target, and the resulting metrics together. We must be able to explain
  why any piece of content exists.
- **Human approval gate before anything goes public.** Generation is automated; *publishing* is
  not. A person confirms the final cut and caption before it posts.
- **Secrets live in env, never in the repo.** API keys for model/video/social providers load from
  the environment. Never commit `.env` or credentials.
- **Provider-agnostic.** Treat video models, voice, and social platforms as swappable adapters.
  Today's best tool will change; the pipeline shouldn't depend on a specific vendor.
- **Validate at boundaries.** Anything coming from an LLM, an external API, or a human prompt is
  untrusted until checked — especially before it triggers a post.
- **Fail loud, with context.** When a generation or publish step fails, say what failed and why,
  not just that it failed. A silent half-finished experiment is worse than none.

## Conventions

- One folder per experiment under `experiments/<date>-<idea-slug>/` holding the brief, script,
  generated assets, publish record, and metrics.
- Idea/concept work is reasoning-heavy → use the **agents**. Mechanical chaining → use the
  **commands**. Reusable know-how → lives in the **skills**.
