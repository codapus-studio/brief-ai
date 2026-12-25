---
title: "An inference server can stay overloaded long after a traffic spike ends"
date: "2026-12-25"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "A new study looks at why agent-serving latency can remain poor even after incoming traffic returns to normal. When a burst fills the cache of intermediate attention data, subsequent requests may have to repeat work that should have been reused. The authors propose RampMeter, which delays admission of new sessions to protect the cache needed by active sessions. In one H200 replay experiment it restored roughly 90% of calls to the time-to-first-token target after the burst, with substantial admission delays for new sessions."
evidence: "23 December 2026 arXiv preprint; analysis, simulations on two production-derived traces and single-H200 replay; not an observed production deployment of RampMeter."
source:
  title: "Chung et al.: Understanding and Preventing KV Capacity Driven Metastability in Agentic LLM Serving"
  url: "https://arxiv.org/abs/2612.38927"
support:
  - title: "AI Brief practical guide: benchmarking LLM inference"
    url: "https://ai.codapus.studio/guides/benchmarking-llm-inference/"
---

## Why recovery can be harder than overload

An agent often returns to the same conversation after a tool call. Keeping its key-value (KV) cache means the serving engine can reuse attention information rather than processing the entire prompt again. When a traffic burst evicts this state, the extra computation can slow existing requests. They then occupy capacity for longer, causing further pressure. The feedback loop can persist even after the initial burst is over.

## The proposed control

RampMeter estimates the future cache needs of running and waiting sessions before admitting new sessions. In Appendix E, the authors replayed Azure Copilot workloads with Qwen3-30B-A3B on one H200. Following a 20-minute burst, the baseline stayed at zero time-to-first-token SLO attainment for the rest of the run. RampMeter returned to roughly 90%. The latency target was five times an unloaded reference, not a fixed customer-facing SLA. The median admission wait for sessions arriving during the burst was 2,795 seconds, nearly 47 minutes.

## Engineering reading

Queueing is not free. Compare ordinary admission and session-aware admission using both existing-session latency and new-session waiting time. Plot cache eviction, recomputation, queue depth and accepted task completions together, including the recovery period. The study does not demonstrate that the same threshold or trade-off will suit every deployment.
