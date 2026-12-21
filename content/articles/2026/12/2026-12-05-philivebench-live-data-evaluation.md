---
title: "An agent eval can separate tool procedure from scientific accuracy"
date: "2026-12-05"
importance: B
editorialType: Research
topic: AI
summary: "PhiLiveBench gives agents Earth-observation tasks that use live data, fixed data and specific snapshots. In the preprint's 261 human-validated tasks, the authors scored the steps the agent took separately from the answer it produced. Following the expected steps didn't always improve the answer. I'd borrow that split for platform evaluations, but not assume the model ranking from scientific tasks carries over to another domain."
seoDescription: "PhiLiveBench separately scores an agent’s tool use and its scientific output across live, snapshot-dependent and fixed data sources."
evidence: "Research preprint · Submitted 2 December; Earth-observation benchmark with 261 human-validated tasks."
source:
  title: "D’Ercole et al.: PhiLiveBench"
  url: "https://arxiv.org/abs/2612.03735"
---

## Use two test lanes

For a live lookup, record the source and time and allow multiple valid tool paths. For a regression test, pin the source snapshot and check the output against a deterministic answer where possible. If a sequence must occur for safety or correctness, test that invariant without insisting on an exact transcript for everything else.
