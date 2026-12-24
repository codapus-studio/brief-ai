---
title: "Kimi K3.2 Flash rolls out to apps, with API and weights still to come"
date: "2026-12-24"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "Moonshot AI introduced Kimi K3.2 Flash on 22 December, targeting faster and cheaper routine tasks with a one-million-token context and image and video support. The company announced API prices of $0.30 per million input tokens and $1.20 per million output tokens. The model rollout is for Kimi's products first; API access and open weights are promised later. Local GPU requirements cannot yet be confirmed from released weights."
evidence: "22 December 2026 Moonshot AI announcement; provider-reported capabilities and planned API prices, not independently benchmarked."
source:
  title: "Moonshot AI: Meet Kimi K3.2 Flash"
  url: "https://www.kimi.ai/blog/kimi-k3-2-flash"
support:
  - title: "Moonshot AI research index with release date"
    url: "https://www.kimi.ai/blog/"
---

## What is available

The announcement describes availability in Kimi's chat, work, coding and mobile products, with API access and weights to follow. The developer's published pricing includes a lower rate for cached input. The company also acknowledges that its Pro model remains stronger for demanding tasks.

## What it means for engineers

A smaller model might be useful for extraction, classification or well-bounded worker tasks. Test it against an appropriate baseline once API access is available. Count failed attempts and corrective calls in the cost, and check latency and quality together. The company flags possible scope overreach in its limitations, so constrain filesystem and tool permissions outside the model.

Wait for the actual weights, architecture details and inference-runtime support before sizing hardware for local hosting.
