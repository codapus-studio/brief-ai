---
title: "Alibaba traces show why agent sandboxes need different capacity planning"
date: "2026-12-24"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "Alibaba and HKUST researchers studied their ROCK sandbox platform across three production clusters. The traces covered around 18 million distinct sandboxes during June to August 2026. Many environments retained CPU and memory allocations while waiting for the next agent action, yet synchronized creation bursts and occasional high CPU peaks still required headroom. The paper connects these observations to image caching, resource reclamation and failure isolation. It is particularly useful when designing shared infrastructure for coding agents and other workloads that need persistent execution state."
evidence: "23 December 2026 arXiv preprint; three months of production telemetry, gateway logs, experiments and incident analysis."
source:
  title: "Gao et al.: Agentic Sandboxes in the Wild"
  url: "https://arxiv.org/abs/2612.38219"
support:
  - title: "Full paper, particularly sections 4 and 7"
    url: "https://arxiv.org/html/2612.38219v1"
  - title: "Kubernetes resource requests and limits"
    url: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
---

## Why idle sandboxes matter

A task may need its filesystem and process context for hours without continuously executing commands. Across the three clusters, the sampled lifetime peaks of individual sandboxes had median CPU-to-allocation ratios of 4.6–9.3% and memory ratios of 2.5–4.6%. At the 99th percentile the CPU ratios approached 100%. This is not a recommendation to reduce all allocations to the median.

## Engineering exercise

Measure sandbox startup latency, image cache misses, requested resources and actual use separately. Include synchronized bursts rather than only steady arrivals. Try a workload with alternating execution and waiting phases, then check whether state can be retained safely while compute is reclaimed.

The trace describes a particular platform and workload mix. The observations support measuring headroom and resource shape, not assuming every sandbox technology offers the same containment, performance or recovery guarantees.
