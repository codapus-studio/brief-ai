---
title: "OpenAI and Etched report near-roofline performance for one Kimi kernel"
date: "2026-12-20"
importance: B
editorialType: Engineering
topic: "AI"
summary: "OpenAI and Etched report getting one Kimi-K3 attention kernel to 97% of its estimated hardware ceiling in a 28-hour run. The ceiling applies to that operation on that hardware, not the whole model. I'd take this as an example of giving an optimization effort a clear target. You still need to measure queueing, token speed and cost before saying the serving system improved."
seoDescription: "How to read OpenAI and Etched’s 97% roofline result without confusing one attention kernel with end-to-end model serving."
evidence: "Joint first-party demonstration published 18 December; one reported kernel result, not an independent serving benchmark."
source:
  title: "OpenAI and Etched: From better models to faster inference"
  url: "https://openai.com/index/faster-inference-with-etched/"
---

## What the result measures

A roofline model estimates a ceiling based on the hardware’s compute and memory-bandwidth limits for a workload. Reaching 97% of that ceiling can be a strong result for an individual kernel without saying anything about queueing, token streaming or the cost of serving a complete model.

## What to verify next

The authors report cosine similarity above 0.999 for the generated kernel. That measures alignment between outputs; it can miss some absolute errors. To qualify an implementation, check numerical tolerances at representative shapes, then measure end-to-end serving separately under a fixed load. The source does not establish that the 28-hour result transfers to other kernels or hardware.
