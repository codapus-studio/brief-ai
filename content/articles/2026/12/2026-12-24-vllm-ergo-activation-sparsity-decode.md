---
title: "vLLM tests when skipping inactive weights actually speeds up inference"
date: "2026-12-24"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "A Red Hat engineer describes experimental vLLM kernels that skip inactive weights in Amazon Ergo's mixture-of-experts layers. On a B200 coding-agent benchmark, decoding per user improved by 7–10% at similar aggregate throughput over 4–32 concurrent sessions. An earlier separate implementation on GB200 was actually slower because other GPU operations consumed the savings. This is a useful lesson for inference tuning: measure a complete serving path at realistic concurrency rather than relying on a faster individual kernel."
evidence: "22 December 2026 original vLLM engineering blog; prototype measurements, including AgentX workload and separate synthetic controls."
source:
  title: "Roberto L. Castro: Exploiting Activation Sparsity in Amazon Ergo"
  url: "https://vllm.ai/blog/2026-12-22-ergo-activation-sparsity"
support:
  - title: "AI Brief practical guide: benchmark LLM inference"
    url: "https://ai.codapus.studio/guides/benchmarking-llm-inference/"
---

## What is activation sparsity?

Some model activations are exactly zero. A multiplication by zero contributes nothing, so a specialized kernel may avoid reading the corresponding weights. When several tokens need different weight rows, more of the matrix must be read anyway.

In the AgentX test with separate eight-B200 nodes for prefill and decode, the reported speed at 16 sessions went from 295 to 325 tokens/s per user. The larger 16% headline came from random prompts. The initial standalone sparse path on GB200 actually reduced end-to-end decode performance by 10–13% because preparation and output-combining operations added overhead.

## What to measure

Compare dense and sparse serving across request shapes and concurrency. Measure accepted completions, latency percentiles and resource consumption alongside per-token speed. A decode improvement is not evidence that an entire agent task gets faster or cheaper. The implementation and results are hardware- and workload-specific.
