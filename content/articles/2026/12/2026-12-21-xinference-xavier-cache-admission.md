---
title: "Xinference 5.1 routes by uncached work, not just queue size"
date: "2026-12-21"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "Xinference 5.1 extends cache sharing and the handoff between prompt processing and generation across supported multi-GPU configurations. Its vLLM scheduler can consider how much of a prompt still needs processing and how busy a replica is. The release also exposes queue and cache signals to help operators tell whether a slow first token came from waiting or recomputing context. These are release capabilities, not measured gains for every backend."
seoDescription: "Xinference 5.1 adds cache-aware admission and diagnostics for supported deployments, including waiting requests and vLLM cache utilization."
evidence: "20 December 2026 tagged release and linked implementation changes; no independent performance results."
source:
  title: "Xinference v5.1.0 release notes"
  url: "https://github.com/xorbitsai/inference/releases/tag/v5.1.0"
---

## Why request count can mislead

Two replicas can have the same number of waiting requests but very different amounts of prompt work left. A replica that already holds the prefix can sometimes skip most of that computation. Xinference combines an estimate of uncached input with replica pressure instead of treating every waiting request as equal. Supported deployments can also reuse prefill work that is still in progress.

## What to validate before rolling out

Replay an identical lagged wave of multi-turn requests on two configurations, then repeat with unrelated prompts. Compare time to first token, actual reused cache, queue wait and failure rate. Include a cold or drained replica so a warm-cache demonstration doesn't become your capacity estimate. Check the backend and parallelism matrix separately: the release does not promise that every engine shares live GPU cache in the same way.
