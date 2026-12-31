---
title: "InvariKV tests whether inference results survive a change in scheduling"
date: "2026-12-31"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "InvariKV tackles a problem that can make evaluation hard to reproduce: the same prompt and seed can generate different tokens when a serving engine batches or schedules requests differently. The authors design cache eviction, speculative decoding and scheduling around the tokens already committed. Across six models, they report no changed output chains in 4,747 paired schedule comparisons at a fixed slot count. The tests also show that a compressed cache can generate reproducible output without matching a full cache exactly. Reproducibility and model accuracy need separate measurements."
evidence: "30 December 2026 preprint by Shankai Chen and colleagues; experimental engine, controlled and full-serving comparisons, predominantly long mathematics workloads; fixed slot count is a requirement."
source:
  title: "InvariKV: A Fast, Bit-Reproducible Inference System for Long Reasoning Chains"
  url: "https://arxiv.org/abs/2612.48839"
support:
  - title: "Full paper: reproducibility and accuracy experiments"
    url: "https://arxiv.org/html/2612.48839v1"
---

## A seed does not control every source of variation

Serving systems share GPU work across requests. They may evict parts of the key-value (KV) cache, pause a request, or accept multiple proposed tokens in one decoding step. If these decisions depend on the batch layout instead of the committed sequence, two requests with identical seeds may end up using different cached states.

InvariKV changes the cache and decoding rules so that scheduling does not change the retained state. Its experiments compare outputs under different companions, request order, memory pressure and speculative decoding settings.

## What the numbers say

Table 3 reports 4,747 paired chain comparisons, including 3,550 where cache eviction occurred, with no changed token sequences at fixed seed and slot count. This is a result under the engine's reproducibility constraints. It does not show that arbitrary engine configurations can reproduce each other.

In separate accuracy experiments with several seeds, mean scores were within 1.1 percentage points of a full-cache reference in four reported model/task settings. For chains averaging at least 32,768 tokens in the reference, the compressed engine solved 265 of 657 attempts versus 269 for the reference. Identical results across schedules are not the same as identical predictions compared with another engine.

## Engineering reading

When testing inference changes, first fix the model revision, request, seed and sampling parameters. Then compare a request run alone with the same request under a changing batch. Record exact tokens and stop reasons separately from task quality and latency. This lets you distinguish sampling noise, execution nondeterminism and a real regression.
