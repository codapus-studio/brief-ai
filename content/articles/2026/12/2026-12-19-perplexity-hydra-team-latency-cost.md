---
title: "Perplexity measures where research-agent teams trade cost for time"
date: "2026-12-19"
importance: B
editorialType: Research
topic: "AI"
summary: "Perplexity trained copies of a research model to coordinate through a shared message board. On its WANDR benchmark, four low-effort peers outscored one high-effort peer using the same trained policy in less than half the modeled time, but cost more in dollars. Another pairing moved both time and cost in the favorable direction. The result is a reason to compare specific configurations, not evidence that more agents make ordinary workloads faster or cheaper."
seoDescription: "Perplexity’s Hydra study separates research-agent quality, modeled latency and dollar cost instead of treating parallelism as free."
evidence: "First-party Hydra research write-up dated 16 December; the team comparison uses an internal benchmark and a modeled clock."
source:
  title: "Perplexity Research: Hydra multi-agent reinforcement learning"
  url: "https://www.perplexity.ai/en-GB/hub/blog/hydra-multi-agent-rl-for-research"
---

## Research deep dive

Each peer has its own context. The peers share a workspace and communicate through a message board. The training setup penalizes the modeled time until the last peer finishes, because a team that takes turns can consume more resources without shortening the critical path. The authors report that four peers at the same effort did not finish sooner on average in a separate comparison before team training.

## What to measure

Hold the task set and acceptance rubric constant. Compare one agent, parallel agents and parallel agents with an explicit coordinator. Report wall-clock time, total spend and cost per accepted report. Inspect runs where peers repeat the same lookup or wait on each other so that a quality gain is not mistaken for useful parallelism.
