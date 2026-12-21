---
title: "vLLM KV cache on NVMe: where SSDs kept pace with DRAM"
date: "2026-12-06"
importance: B
editorialType: Engineering
topic: AI
summary: "In AMD and Embedded LLM's Kimi-K3 replay, a 1.8 TB NVMe KV-cache pool came within 1% of the throughput of equal-sized DRAM at 48, 70 and 96 concurrent sessions. Most prompt tokens were still served from GPU memory, and the SSDs took sustained writes. I'd check where cache hits land, how long they take and how much the drives write. The result doesn't make SSDs a drop-in replacement for DRAM."
seoDescription: "AMD and Embedded LLM measured NVMe KV-cache throughput within 1% of equal-sized DRAM pools in selected vLLM replay tests."
evidence: "Engineering reading · 23 November; vendor experiments on AMD MI355X GPUs."
source:
  title: "AMD and Embedded LLM: Skip the DRAM Tier"
  url: "https://vllm.ai/blog/2026-11-23-skip-the-dram-tier"
---

## What the cache stores

The KV cache holds intermediate attention state so a model can reuse a prompt prefix rather than process it again. In a storage comparison, count where hits land, how long retrieval takes, and how much is written. Equal capacity is a useful control; peak throughput alone can hide a change in tail latency or drive wear.
