---
title: "OpenAI and Etched report near-roofline performance for one Kimi kernel"
date: "2026-12-20"
importance: B
editorialType: Engineering
topic: "AI"
summary: "OpenAI and Etched say an AI-assisted engineering run produced a Kimi-K3 attention kernel for Etched hardware and reached 97% of its estimated roofline in 28 hours. The roofline is a ceiling for that operation, not a measure of how fast the full model serves users. The experiment is useful for showing how a narrowly defined performance target can guide optimization. It does not establish an end-to-end speedup or a general replacement for kernel engineers."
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
