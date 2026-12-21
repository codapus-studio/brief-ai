---
title: "IBM Research tests harness changes without swapping the model"
date: "2026-12-21"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "IBM Research changed how its CUGA agent shortlists tools, calls them and formats the reply without changing the model. In its VAKRA benchmark, it scored 52.8% on multistep tasks versus 27.9% for a reference agent using the same model. It still succeeded only 33.4% of the time on tasks with policy constraints. The result is a good reason to test your agent's setup before paying for a bigger model."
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
