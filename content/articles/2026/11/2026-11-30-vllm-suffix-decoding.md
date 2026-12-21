---
title: "vLLM moves suffix decoding onto the GPU"
date: "2026-11-30"
published: "2026-12-03"
importance: A
editorialType: Engineering
topic: AI
summary: "Instead of running a separate draft model, vLLM can use repeated token sequences to guess what comes next, then check the guesses against the main model. The maintainers saw throughput improve on some NVIDIA L4 workloads, but the default settings lost throughput at higher concurrency. Speculation also made the first token slower in a single-request test. I'd measure first-token latency and throughput separately on the same traffic before enabling it by default."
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
