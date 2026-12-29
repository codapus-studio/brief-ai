---
title: "Why a 90% evaluation gate can miss every policy regression"
date: "2026-12-29"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Laís Carvalho from Pydantic tested a synthetic support agent against two changes to its refund-policy prompt. Each change passed all eight runs under a 90% assertion pass-rate gate, even though some answers violated the policy. A stricter per-rule gate caught three and five of the eight runs respectively, but still missed rare failures. This is a practical GitHub Actions example of separating critical checks from less important quality metrics, and of why a green CI result is not proof of safety."
evidence: "23 December 2026 Pydantic engineering tutorial, invented support agent and tickets; eight runs per branch with 48 sampled answers and 192 assertions per run."
source:
  title: "Laís Carvalho: quality gates for AI agents"
  url: "https://pydantic.dev/articles/ai-agent-quality-gates"
support:
  - title: "AI Brief: evaluating AI agents"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## Not every failure has the same cost

The example uses a structured refund decision and a customer-facing reply. Code checks the decision against the policy, while a model judge assesses whether the reply promises an exception that should not be allowed. These two evaluators found different failures.

A general assertion pass-rate threshold treats an incorrect refund much like a slightly long reply. The author therefore requires zero policy-check failures and separately allows a small number of lower-impact failures.

## What one CI run can miss

The two modified prompts produced four and five bad answers respectively in 384 responses each. Neither branch was blocked by the 90% assertion gate in any of its eight runs. The stricter policy gate blocked three of eight runs on one and five on the other.

A regression that affects 1% of independent answers has only about a 38% chance of being seen in 48 samples. Actual model responses need not be independent or have a stable failure probability. The author measured a changing rate in follow-up runs with the same prompts.

## Engineering reading

Use a separate test dataset and rubric that a change to the agent cannot silently rewrite. Make the CI test a required status check. Capture failed cases and run more examples where previous failures clustered. For policy decisions that can be checked deterministically, enforce them in the application as well as evaluating the agent. The tutorial is an example, not a universal threshold.
