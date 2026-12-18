---
title: "vLLM and AMD measure the cost of faster Kimi K3.1 responses"
date: "2026-12-18"
importance: B
editorialType: Engineering
topic: "AI"
summary: "The vLLM and AMD team used separate pools for prompt processing and generation to serve Kimi K3.1 Pro across MI355X nodes. On its AgentX workload, one configuration reported 55.2 generated tokens per second per user and 63.1 million total tokens per modeled dollar; a different configuration reached 335.3 generated tokens per second per user at 5.74 million total tokens per modeled dollar. The results show two operating points, not simultaneous maxima, and do not establish end-to-end costs or real-user task success."
seoDescription: "An AMD and vLLM benchmark shows how serving configuration changes the trade-off between interactivity and modeled compute cost."
evidence: "First-party benchmark dated 16 December. AgentX uses synthetic acceptance curves and a reference GPU-hour price; real-weight accuracy is tested separately."
source:
  title: "vLLM: Scaling Kimi K3.1 Pro on AMD Instinct MI355X"
  url: "https://vllm.ai/blog/2026-12-16-kimi-k31-pro-di-mi355x"
---

## Why the operating point matters

The higher-throughput recipe splits prompt processing across two nodes and generation across three. The faster-per-user recipe uses one of each at lower concurrency. Comparing only the cheapest token rate would obscure which service meets the user's latency target.

## What to measure before choosing

Hold the workload and acceptance criteria fixed. Plot generated speed per user against cost per accepted task, with queue time and operator cost visible separately. The source prices GPU time at an assumed $1.50 per hour; it does not quote a hosting price.
