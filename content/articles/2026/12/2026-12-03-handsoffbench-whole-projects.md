---
title: "Why passing the subtasks does not mean the project is done"
date: "2026-12-03"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "HandsOffBench uses 32 simulated projects with dependencies across many apps and services. No tested configuration completed an entire project, and the same subtasks were harder in sequence than in isolation. For engineering teams, the warning is that individual tool tests cannot prove a workflow survives bad intermediate state. The result is a benchmark finding, not a universal limit on real deployments."
seoDescription: "HandsOffBench uses 32 simulated projects with dependencies across many apps and services."
evidence: "Research preprint posted 1 December; simulated environments."
source:
  title: "HandsOffBench preprint"
  url: "https://arxiv.org/abs/2612.01122"
---

## Engineering takeaway

Add one end-to-end acceptance test to a workflow that already has unit tests. Include a bad intermediate result and check whether the system notices, recovers or stops before it treats a partial outcome as success.
