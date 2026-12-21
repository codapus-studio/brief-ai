---
title: "Speculative decoding and request scheduling change each other’s results"
date: "2026-11-28"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "A draft model can make one response faster without making the whole agent workflow faster. The JS² preprint looks at speculative decoding alongside scheduling, because agent steps depend on one another and share serving capacity with other requests. The authors tested several workloads and traces in vLLM and SGLang. Before changing both knobs in production, I'd replay the same traffic and compare the time for a complete agent run, not just how quickly tokens arrive."
seoDescription: "The JS² preprint studies speculative decoding and serving schedules together rather than treating them as independent tuning knobs."
evidence: "Archive reading · Research preprint with vLLM and SGLang experiments."
source:
  title: "JS²: Joint Scheduling and Speculative Decoding for Efficient Agentic LLM Inference"
  url: "https://arxiv.org/abs/2611.38629"
---

## Engineering takeaway

Measure the end-to-end agent run as well as output-token time. Compare an unchanged scheduler, a decoding-only change and the combined configuration under the same concurrent workloads.
