---
title: "Perplexity tests batching search calls inside the agent loop"
date: "2026-12-04"
importance: A
editorialType: Engineering
topic: AI
summary: "Perplexity's Code Mode can run several searches together, then filter what it sends back to the model. In its same-model xhigh test, quality-adjusted recall went from 78.7% to 80.5% and average cost went from $5.57 to $3.85 per task. The larger headline savings also include a change of model. This was the first 100 tasks of Perplexity's research benchmark, not production workflows with side effects, so I'd test whether batching preserves call status and evidence."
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
