---
title: "vLLM KV cache on NVMe: where SSDs kept pace with DRAM"
date: "2026-12-06"
importance: B
editorialType: Engineering
topic: AI
summary: "AMD and Embedded LLM tested a 1.8 TB NVMe KV-cache pool against equal-sized DRAM for vLLM serving Kimi-K3. Throughput stayed within 1% at 48, 70 and 96 concurrent sessions in their replay runs. Most prompt tokens were still served from GPU memory, and the drives took sustained writes. The finding is about this cache tier and workload, not about SSDs becoming interchangeable with DRAM. Measure reuse and drive writes before copying the design."
seoDescription: "AMD and Embedded LLM measured NVMe KV-cache throughput within 1% of equal-sized DRAM pools in selected vLLM replay tests."
evidence: "Engineering reading · 23 November; vendor experiments on AMD MI355X GPUs."
source:
  title: "AMD and Embedded LLM: Skip the DRAM Tier"
  url: "https://vllm.ai/blog/2026-11-23-skip-the-dram-tier"
---

## What the cache stores

The KV cache holds intermediate attention state so a model can reuse a prompt prefix rather than process it again. In a storage comparison, count where hits land, how long retrieval takes, and how much is written. Equal capacity is a useful control; peak throughput alone can hide a change in tail latency or drive wear.
