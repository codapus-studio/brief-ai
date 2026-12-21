---
title: "Agent Arena tests models and harnesses separately in live sessions"
date: "2026-12-21"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "Agent Arena researchers randomized both the model and the harness assigned to users starting real work sessions. Their design helps separate the contribution of the model from the wrapper that manages context and tool calls. The preprint distinguishes user-confirmed completion from signals such as tool reliability and overclaimed work. Those outcomes are useful for designing an internal evaluation, but they describe one platform and do not establish that its leaderboard transfers to another workload."
seoDescription: "Agent Arena randomizes model and harness assignment during live tasks, measuring user-confirmed completion separately from tool reliability."
evidence: "16 December 2026 arXiv preprint; randomized live-platform assignment, not independent enterprise validation."
source:
  title: "Agent Arena: Large-Scale Randomized Controlled Trials for AI Evaluation"
  url: "https://arxiv.org/abs/2612.27331"
support:
  - title: "Methods: assignment and capability signals"
    url: "https://arxiv.org/html/2612.27331v1#S3"
---

## The part worth borrowing

A fair harness comparison shouldn't silently swap the model too. The team assigned the model and harness independently at session start, with assignment probabilities that could change over time. One completion measure is the user's explicit response to the interface, not a forensic check of the system that was changed. The study also notes that the platform and user behavior evolved during the observation period.

## A smaller experiment for a platform team

Start with two models and two wrappers. Run all four combinations on the same held-out task families and grade the outcome, evidence source and tool behavior separately. An answer can be correct even though the agent used the wrong record. Don't ask real users to randomize consequential actions until the offline checks and approval boundaries are in place.
