---
title: "AMD shows why splitting a KV cache can help one request"
date: "2026-12-17"
importance: C
editorialType: Engineering
topic: AI
summary: "In a 14 December engineering write-up, AMD explains why a long request can leave much of a GPU idle even when attention reads a large KV cache. Splitting the cached history gave the GPU more independent work in one Radeon configuration. For a single 32,768-token request, the traced attention time on the R9700 fell from 4.37 ms to 0.099 ms per layer in the compared kernels. That is not an end-to-end speedup or a claim about all GPUs or workloads."
seoDescription: "In a 14 December engineering write-up, AMD explains why a long request can leave much of a GPU idle even when attention reads a large KV cache."
evidence: "First-hand kernel traces for a specific model, device, context length and concurrency."
source:
  title: "vLLM Blog: attention backends on AMD Radeon"
  url: "https://vllm.ai/blog/2026-12-14-radeon-attention"
---

## What the source shows

Splitting makes more of the GPU available to one long request but introduces partial results to merge. The change addresses a kernel scheduling problem, not the host dispatch and collective waiting problem covered in the previous edition.

## What to check

For a serving benchmark, sweep prompt length and concurrency independently. Compare kernel time and end-to-end time per output token so a faster kernel cannot stand in for a faster service.
