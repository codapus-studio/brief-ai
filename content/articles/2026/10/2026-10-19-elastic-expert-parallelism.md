---
title: "Scaling mixture-of-experts servers without restarting every worker"
date: "2026-10-19"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "vLLM describes elastic scaling for a model whose experts are distributed across accelerator workers. Rather than rebuilding every communication connection, it prepares new peers while existing workers continue to serve, then activates them during a separate transition. Existing workers can keep using captured GPU execution graphs. It is an engineering result for a particular runtime, not a promise that every scale event is disruption-free."
seoDescription: "vLLM describes elastic scaling for a model whose experts are distributed across accelerator workers."
evidence: "Archive reading · Implementation experiments in vLLM and NIXL."
source:
  title: "vLLM Blog: Near-zero-downtime scaling in Elastic Expert Parallelism"
  url: "https://vllm.ai/blog/2026-10-19-elastic-ep-near-zero-downtime"
---

## Engineering takeaway

Measure the transition, not just the pre- and post-scale steady states. Record p99 latency and failures through preparation, activation and the first requests handled by added capacity.
