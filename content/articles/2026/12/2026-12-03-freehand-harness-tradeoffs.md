---
title: "A leaner agent harness wins in some tests, not all"
date: "2026-12-03"
published: "2026-12-03"
importance: A
editorialType: Research
topic: AI
summary: "Microsoft researchers report higher scores and lower average cost for a lightweight harness across the tested frontier-model settings. Their lower-tier models favoured the first-party harnesses instead. That makes the system design question more interesting than the ranking: which workflow rules help a particular model, and which prevent it from adapting? The preprint is evidence for testing harness and model combinations together. It does not show that removing permission boundaries or review makes an agent safer in production."
seoDescription: "Microsoft researchers report higher scores and lower average cost for a lightweight harness across the tested frontier-model settings."
evidence: "Research preprint posted 1 December; benchmark results from the authors."
source:
  title: "Microsoft researchers: Freehand preprint"
  url: "https://arxiv.org/abs/2612.02442"
---

## Engineering takeaway

Run the two configurations against a benign, reproducible test suite with identical task, model and budget. Record validated outcomes, elapsed time and review effort. Keep permission checks and approval requirements fixed so that you are measuring workflow choices rather than access differences.
