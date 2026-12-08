---
title: "llm-d keeps Kubernetes routing while adding SGLang as a serving engine"
date: "2026-12-07"
importance: B
editorialType: Engineering
topic: AI
summary: "The llm-d and SGLang teams describe using the same Kubernetes orchestration and routing layer for SGLang and vLLM. Their benchmark also shows how shared storage can recover cached context after a prefill replica fails. In the tested H200 setup, the authors report a shorter recovery time to first token for a cold replica using shared storage. This measures a particular model, trace and storage configuration, not a portable result for every cluster."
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
