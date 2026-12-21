---
title: "IBM Research tests harness changes without swapping the model"
date: "2026-12-21"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "IBM Research reports improving its CUGA agent on VAKRA by changing how it calls tools, narrows the tool list and formats final answers. On multistep tasks, CUGA scored 52.8% versus 27.9% for a reference agent using the same model. On the policy-constrained slice, CUGA still succeeded only 33.4% of the time."
seoDescription: "IBM Research compares tool selection, function calling and answer formatting in CUGA, with same-model results and benchmark limitations."
evidence: "Engineering reading from 1 December 2026; author-reported VAKRA benchmark results, not production measurements."
source:
  title: "IBM Research: Harness Engineering Through Configuration"
  url: "https://huggingface.co/blog/ibm-research/cuga-lessons-from-vakra"
---

## Read the harness, not just the leaderboard

A large tool catalog can include many nearly identical operations. CUGA can use embeddings to narrow the catalog before asking the model to pick, or use a hybrid approach. Explicit function calls and a separate output-formatting step change different parts of the run. The same-model comparison measures the combined harness, not the causal contribution of each individual change.

## What to try

Keep the model and cases fixed. Try one shortlist size change and log whether the actual tool needed by each case was still available. Score selection, successful execution and output format separately. Shortlisting guides relevance; it should not determine which operations a caller is authorized to perform.
