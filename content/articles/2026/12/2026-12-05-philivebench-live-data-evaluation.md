---
title: "An agent eval can separate tool procedure from scientific accuracy"
date: "2026-12-05"
importance: B
editorialType: Research
topic: AI
summary: "PhiLiveBench evaluates agents on Earth-observation tasks spanning live, snapshot-dependent and fixed sources. It scores the workflow separately from the answer, using different checks for numeric results, open responses and generated artefacts. Following the expected tool sequence did not necessarily mean producing a better answer. The transferable lesson is to test workflow invariants and outcome quality separately; the domain scores and model ranking should not be assumed to carry over to platform operations."
seoDescription: "PhiLiveBench separately scores an agent’s tool use and its scientific output across live, snapshot-dependent and fixed data sources."
evidence: "Research preprint · Submitted 2 December; Earth-observation benchmark with 261 human-validated tasks."
source:
  title: "D’Ercole et al.: PhiLiveBench"
  url: "https://arxiv.org/abs/2612.03735"
---

## Use two test lanes

For a live lookup, record the source and time and allow multiple valid tool paths. For a regression test, pin the source snapshot and check the output against a deterministic answer where possible. If a sequence must occur for safety or correctness, test that invariant without insisting on an exact transcript for everything else.
