---
title: "Why a second prefill host did not improve TPU efficiency"
date: "2026-12-28"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Google and RadixArk describe serving GLM-5.3-Flash on Ironwood TPUs with separate prefill and decode workers. In a one-hour coding workload, separating the stages improved throughput per chip by 15–62% across the reported interactivity range compared with colocated serving. Adding a second prefill host was less efficient because shared prefixes occupied independent caches and more prompt computation was needed. This is a useful capacity planning example, not a general performance claim for every workload or accelerator."
evidence: "22 December 2026 original Google Developers Blog engineering benchmark with RadixArk; one-hour runs under a high-reuse agentic workload."
source:
  title: "Linkun Chen, Qinghan Chen and Haolin Fu: Disaggregated Serving for Hybrid MoE Models"
  url: "https://developers.googleblog.com/disaggregated-serving-for-hybrid-moe-models-scaling-glm-53-flash-on-ironwood-tpu-with-sglang-torchtpu/"
support:
  - title: "SGLang TorchTPU project"
    url: "https://github.com/sgl-project/sglang-torchtpu"
  - title: "AI Brief: benchmarking LLM inference"
    url: "https://ai.codapus.studio/guides/benchmarking-llm-inference/"
---

## Capacity is not just the number of accelerators

Prefill processes input tokens; decode generates the answer sequentially. The authors ran these stages in separate pools so they could optimize their layouts independently. The tested model combines linear-attention and sparse-attention layers with a mixture-of-experts architecture.

Their 12-chip layout with one prefill and two decode hosts reached 45,481 tokens per second per chip at the reported p90 interactivity of 71.6. A 20-chip layout with two prefill and three decode hosts reached 44,302 at a slightly lower interactivity of 69.0. Absolute throughput increased, but efficiency per chip fell.

## The cache-sharing problem

The team tried several routing strategies. One cache-aware routing configuration caused more shared prefixes to be recomputed, and live tracking of active requests improved queue balance without resolving the throughput bottleneck. A larger pipeline combining both prefill hosts also performed worse in the end-to-end workload than its isolated compute benchmark suggested.

## Engineering reading

Benchmark a single prefill pool against a larger pool with the same model, request distribution and latency requirements. Record actual cache hits, uncached prompt tokens, queue time and throughput per accelerator. The reported workload had roughly 97% theoretical prefix reuse and used speculative decoding. A workload with mostly unique or short prompts may behave differently.
