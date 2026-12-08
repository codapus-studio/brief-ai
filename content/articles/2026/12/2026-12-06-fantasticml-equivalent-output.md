---
title: "FantasticML asks whether faster ML code still produces equivalent results"
date: "2026-12-06"
importance: A
editorialType: Research
topic: AI
summary: "FantasticML brings together 48 expert-reviewed machine-learning research tasks, many with reproduced baselines. Its speed tests compare against a reference implementation on the same kind of accelerator and check that outputs still match within a tolerance. For engineering teams, that is a stronger test than asking whether a patch finishes sooner on an arbitrary run. The tasks are expensive, and the authors note that improvements can reuse known techniques. Passing the benchmark is not proof of a new discovery."
seoDescription: "FantasticML compares agent changes against strong ML baselines and checks that faster code still produces equivalent outputs."
evidence: "Research preprint · Submitted 2 December; Berkeley author explanation published 5 December."
source:
  title: "Lyu et al.: Fantastic ML Discoveries and Where to Find Them"
  url: "https://arxiv.org/abs/2612.03329"
support:
  - title: "Berkeley AI Research: the authors explain the benchmark"
    url: "https://bair.berkeley.edu/blog/2026/12/05/fantasticml/"
---

## Borrow the rule, not the compute budget

Benchmark one kernel or pipeline step on the same machine before and after the change. Freeze its input, check outputs against a declared tolerance, then compare repeated timings. A patch that finishes faster by silently skipping work should not pass.
