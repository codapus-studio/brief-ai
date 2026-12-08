---
title: "Speculative decoding and request scheduling change each other’s results"
date: "2026-11-28"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "The JS² preprint studies speculative decoding and serving schedules together rather than treating them as independent tuning knobs. A speculative draft may make one request finish sooner, but shared serving capacity and the dependencies between agent steps can change the system-wide effect. The authors report evaluations spanning multiple workloads and serving traces. The reported gains belong to that setup, not every model, accelerator or traffic mix."
seoDescription: "The JS² preprint studies speculative decoding and serving schedules together rather than treating them as independent tuning knobs."
evidence: "Archive reading · Research preprint with vLLM and SGLang experiments."
source:
  title: "JS²: Joint Scheduling and Speculative Decoding for Efficient Agentic LLM Inference"
  url: "https://arxiv.org/abs/2611.38629"
---

## Engineering takeaway

Measure the end-to-end agent run as well as output-token time. Compare an unchanged scheduler, a decoding-only change and the combined configuration under the same concurrent workloads.
