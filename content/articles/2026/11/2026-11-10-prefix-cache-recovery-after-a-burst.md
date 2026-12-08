---
title: "A short burst can leave the inference cache slow after it ends"
date: "2026-11-10"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "This preprint studies an operational failure mode in prefix-cached agent serving: load has fallen back to normal, but service performance has not yet recovered. The result is a reason to include a recovery phase in load tests, rather than considering an incident over as soon as traffic falls. The magnitude depends on the system and workload studied, so the important lesson is to measure the cache and queue recovery together."
seoDescription: "A preprint studies why agent inference can stay slow after a traffic burst and how prefix-cache recovery affects serving."
evidence: "Archive reading · Research preprint; deployment-specific effects."
source:
  title: "Bursts That Outlast Themselves (preprint)"
  url: "https://arxiv.org/abs/2611.13412"
---

## Engineering takeaway

After a steady-state test, add a short burst and then restore the original arrival rate. Continue recording latency and cache hits until both have returned to their pre-burst ranges.
