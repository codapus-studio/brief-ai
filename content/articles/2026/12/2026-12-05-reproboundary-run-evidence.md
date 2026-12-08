---
title: "ReproBoundary checks whether coding agents actually ran the experiment"
date: "2026-12-05"
importance: A
editorialType: Research
topic: AI
summary: "ReproBoundary asks coding agents to reproduce AI experiments under fixed resource budgets, then checks required stages in execution traces and recomputes metrics from the submitted outputs. Only 23.9% of 423 runs met the authors’ execution success criteria across nine model-and-agent configurations. For platform teams, the reusable idea is to verify the work and its result separately, instead of treating a convincing report as a successful run. The tasks cover 47 research reproductions, so that rate should not be read as a general coding-agent failure rate."
seoDescription: "ReproBoundary checks agent traces and independently recomputes results to see whether coding agents reproduced research experiments."
evidence: "Research preprint · Submitted 2 December; controlled reproduction tasks with frozen evaluators."
source:
  title: "Sun et al.: ReproBoundary"
  url: "https://arxiv.org/abs/2612.03381"
---

## Borrow the verification pattern

Pick a fixture whose output can be recomputed by a runner the agent cannot change. Require the trace to show the intended stage ran and require the independent checker to reproduce the reported number. Keep those signals distinct: a genuine run can still produce a wrong result, and a correct-looking number can arrive without a valid run. The paper is a preprint and its task construction used model assistance under human review.
