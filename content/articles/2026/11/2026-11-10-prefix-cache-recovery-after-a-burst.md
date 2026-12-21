---
title: "A short burst can leave the inference cache slow after it ends"
date: "2026-11-10"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "After a burst ends, an inference service can still be slow even though new requests have dropped back to normal. This preprint studies that gap in a setup that caches repeated prompt state for agents. Keep the load test running after you lower the arrival rate, and watch cache hits, queues and response times together. The recovery time depends on the system and traffic, so measure it on your own service."
seoDescription: "A preprint studies why agent inference can stay slow after a traffic burst and how prefix-cache recovery affects serving."
evidence: "Archive reading · Research preprint; deployment-specific effects."
source:
  title: "Bursts That Outlast Themselves (preprint)"
  url: "https://arxiv.org/abs/2611.13412"
---

## Engineering takeaway

After a steady-state test, add a short burst and then restore the original arrival rate. Continue recording latency and cache hits until both have returned to their pre-burst ranges.
