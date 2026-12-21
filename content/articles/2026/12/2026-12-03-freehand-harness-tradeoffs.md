---
title: "A leaner agent harness wins in some tests, not all"
date: "2026-12-03"
published: "2026-12-03"
importance: A
editorialType: Research
topic: AI
summary: "Microsoft's Freehand preprint found that a lighter harness improved scores and lowered average costs in the frontier-model settings it tested. The lower-tier models did better with their first-party harnesses. I'd keep the task and budget fixed and compare both harnesses with the model you're planning to use. The experiment doesn't show that removing permission checks or human review makes an agent safer in production."
seoDescription: "Microsoft researchers report higher scores and lower average cost for a lightweight harness across the tested frontier-model settings."
evidence: "Research preprint posted 1 December; benchmark results from the authors."
source:
  title: "Microsoft researchers: Freehand preprint"
  url: "https://arxiv.org/abs/2612.02442"
---

## Engineering takeaway

Run the two configurations against a benign, reproducible test suite with identical task, model and budget. Record validated outcomes, elapsed time and review effort. Keep permission checks and approval requirements fixed so that you are measuring workflow choices rather than access differences.
