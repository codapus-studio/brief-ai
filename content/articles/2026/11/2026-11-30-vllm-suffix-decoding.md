---
title: "vLLM moves suffix decoding onto the GPU"
date: "2026-11-30"
published: "2026-12-03"
importance: A
editorialType: Engineering
topic: AI
summary: "vLLM’s newer model runner can predict likely continuations by looking up repeated token sequences rather than loading a separate draft model. The target model still verifies the guesses. In the maintainers’ NVIDIA L4 tests, this improved throughput in some workloads, but the default settings lost throughput at higher concurrency and speculation raised the time to the first token in a single-request test. The practical takeaway: measure your own traffic mix before treating speculative decoding as a blanket speedup."
seoDescription: "vLLM’s newer model runner can predict likely continuations by looking up repeated token sequences rather than loading a separate draft model."
evidence: "Engineering write-up · Maintainer benchmarks"
source:
  title: "vLLM engineering write-up"
  url: "https://vllm.ai/blog/2026-11-30-suffix-decoding-mrv2"
support:
  - title: "vLLM source and documentation"
    url: "https://github.com/vllm-project/vllm"
---

## What to measure

Replay the same workload with speculation off, on, and on with adaptive verification. Plot time to first token, output-token latency, and throughput separately. Keep cache and batching settings consistent.

## A shared serving caveat

vLLM documents that the shared suffix corpus can influence decode speed across requests. Treat that as a separate isolation consideration from whether verified drafts preserve the target distribution.
