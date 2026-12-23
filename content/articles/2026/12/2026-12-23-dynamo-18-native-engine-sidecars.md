---
title: "Dynamo 1.8 promotes native inference-engine sidecars"
date: "2026-12-23"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "NVIDIA's open-source Dynamo 1.8 release promotes sidecar support for vLLM, SGLang and TensorRT-LLM out of experimental status. This lets operators keep an engine's native interface while adding distributed routing and other orchestration separately. The router can also take CPU-resident prefix caches into account, and the planner can use captured traffic to adjust deployment scaling. The release includes benchmark results, but the improvement from any of these changes depends on the traffic and hardware in the deployment."
evidence: "18 December 2026 release notes; upstream feature and workload-specific measurements."
source:
  title: "Dynamo v1.8.0 release notes"
  url: "https://github.com/ai-dynamo/dynamo/releases/tag/v1.8.0"
---

## Why the sidecar matters

An inference engine handles model execution. An orchestration layer can coordinate many workers, including routing requests to those likely to have relevant cached state. Keeping these as separate components allows a platform team to reason about engine upgrades and orchestration upgrades independently.

## What to verify

Compare a native-engine deployment against the same engine with Dynamo. Replay a fixed request trace, including cache misses and bursts, and measure latency for the first token, throughput and resource use. Then test a rolling update and a worker failure. A faster scheduler on a particular benchmark does not guarantee better results when the GPU or storage is the limiting factor.
