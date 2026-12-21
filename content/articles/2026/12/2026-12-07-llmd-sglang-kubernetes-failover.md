---
title: "llm-d keeps Kubernetes routing while adding SGLang as a serving engine"
date: "2026-12-07"
importance: B
editorialType: Engineering
topic: AI
summary: "With llm-d, teams can use SGLang or vLLM under the same Kubernetes routing and orchestration layer. The project's H200 benchmark shows one way to restore cached context on a cold replica using shared storage. Median time to the first token dropped from 38.8 to 16.8 seconds in that recovery case. I'd also count failed and delayed requests during failover, since the result comes from one model, traffic trace and storage setup."
seoDescription: "llm-d brings SGLang under its Kubernetes routing layer and tests restoring cached context after a prefill replica fails."
evidence: "Engineering reading · Originally published 23 November 2026; project-run H200 benchmarks."
source:
  title: "llm-d: Bringing First-Class SGLang Serving to llm-d"
  url: "https://llm-d.ai/blog/serving-glm-5-2-sglang-tiered-kv-cache-on-llm-d"
---

## Put engine differences behind a routing contract

Each attention rank has its own cache and can be registered as a separate endpoint. That gives the router somewhere specific to send a request whose conversation prefix is already cached, while deployment and scheduling stay under the same platform controls.

## Test recovery with real traffic

In the reported cold-replica case, adding shared storage reduced median time to first token from 38.8 to 16.8 seconds. When reproducing the test, measure missed requests and recovery tail latency alongside cache hit rate. A high hit rate among restored requests does not say how much traffic failed or waited during recovery.
