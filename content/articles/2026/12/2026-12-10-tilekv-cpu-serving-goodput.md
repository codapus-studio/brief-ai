---
title: "TileKV makes cached prompts cheaper to read on AMX CPUs"
date: "2026-12-10"
importance: "C"
editorialType: "Research"
topic: "AI"
summary: "A TileKV preprint shows why cache capacity is not the whole story when serving an LLM on CPUs. Its vLLM prototype reduces repeated reads and keeps cached state in a format Intel AMX can consume directly. The largest reported goodput gain, 48.3×, came on a specific long-document workload where the baseline frequently recomputed evicted content. It is an upper result in that comparison, not a general speedup claim or evidence that CPU serving beats GPUs."
seoDescription: "TileKV tests CPU-friendly cache reads in vLLM and shows why goodput depends on workload, cache capacity and latency targets."
evidence: "Preprint, Intel Xeon AMX prototype and latency-target experiments"
source:
  title: "Kim and Cho: Rearchitecting the KV Cache for On-CPU LLM Serving"
  url: "https://arxiv.org/abs/2612.12029"
support:
  - title: "Full paper: workload and SLO results"
    url: "https://arxiv.org/html/2612.12029v1"
  - title: "vLLM: Benchmark metrics"
    url: "https://docs.vllm.ai/en/stable/benchmarking/cli/"
---

## What the prototype changes

The system avoids rereading the same cached prefix unnecessarily, uses INT8 state suited to the CPU's matrix engine, and plans batches around the estimated cost of reading that state. It aims to keep an expensive incoming prompt from slowing token generation for requests already in the batch.

## How to read 48.3×

The 7 December paper measures the traffic level the system can sustain while 90% of requests meet its targets for first-token latency and time per output token. Its biggest gain was on LooGLE, where the proposed format fit more document state in cache. Compare cold and warm runs with the same model, workload, memory budget and latency thresholds before using the figure for capacity planning.
