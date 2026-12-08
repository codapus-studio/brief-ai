---
title: "Perplexity tests batching search calls inside the agent loop"
date: "2026-12-04"
importance: A
editorialType: Engineering
topic: AI
summary: "Perplexity added a JavaScript runtime that can launch multiple searches and filter the results before returning them to the model. In its same-model xhigh comparison, quality-adjusted recall rose from 78.7% to 80.5% and average spend fell from $5.57 to $3.85 per task. The bigger savings in the headline also count a model upgrade. The comparison used the first 100 tasks in Perplexity’s own research benchmark, not production workflows with side effects. The platform question is whether batching saves money without losing the evidence or status of individual calls."
seoDescription: "Perplexity added a JavaScript runtime that can launch multiple searches and filter the results before returning them to the model."
evidence: "Vendor benchmark · Published 3 December; 100 selected benchmark tasks."
source:
  title: "Perplexity: Introducing Code Mode in the Agent API"
  url: "https://www.perplexity.ai/en-GB/hub/blog/introducing-code-mode-in-the-agent-api"
support:
  - title: "Perplexity’s WANDR benchmark and scoring"
    url: "https://www.perplexity.ai/en-GB/hub/blog/wandr-benchmark-evaluating-research-agents-that-must-search-wide-and-deep"
---

## What the comparison isolates

The same-model result is the useful estimate for this change: roughly 31% lower average spend in this evaluation. It is not a forecast for an arbitrary workload or a test of recovery after a partial failure.

## What to test in your own harness

Compare independent read-only lookups issued individually with the same lookups batched. Track how much evidence returns to the model, whether citations still resolve, and which work can be retried if one lookup times out.
