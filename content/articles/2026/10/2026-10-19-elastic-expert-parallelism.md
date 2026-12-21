---
title: "Scaling mixture-of-experts servers without restarting every worker"
date: "2026-10-19"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "vLLM describes how it adds capacity to a running mixture-of-experts deployment. It gets new workers ready while existing ones keep serving, then brings the extra workers into use during a separate transition. That avoids rebuilding every communication connection up front and lets existing workers keep their captured GPU graphs. Measure tail latency and failures during the handover itself; results for vLLM and NIXL don’t guarantee a clean scale-up on every setup."
seoDescription: "vLLM describes elastic scaling for a model whose experts are distributed across accelerator workers."
evidence: "Archive reading · Implementation experiments in vLLM and NIXL."
source:
  title: "vLLM Blog: Near-zero-downtime scaling in Elastic Expert Parallelism"
  url: "https://vllm.ai/blog/2026-10-19-elastic-ep-near-zero-downtime"
---

## Engineering takeaway

Measure the transition, not just the pre- and post-scale steady states. Record p99 latency and failures through preparation, activation and the first requests handled by added capacity.
