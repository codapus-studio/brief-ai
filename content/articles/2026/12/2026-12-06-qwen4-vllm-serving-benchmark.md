---
title: "Qwen4 on vLLM: what a 514 tokens/s benchmark actually measures"
date: "2026-12-06"
importance: A
editorialType: Engineering
topic: AI
summary: "The Qwen4 figure of 514 tokens per second is for one stream on one NVIDIA B300 using the FP8 checkpoint, selected prompts and recommended sampling settings. That's not a throughput estimate for an endpoint with many users. The serving notes also describe keeping additional N-gram embeddings in host memory. I'd test under concurrency and watch host memory and transfer behaviour, instead of sizing a deployment from the single-request number."
seoDescription: "Read vLLM’s Qwen4 single-request throughput result in context, and see what to measure before choosing GPU capacity."
evidence: "Release engineering · 4 December; vLLM team measurements, single request on one B300."
source:
  title: "vLLM and Inferact: Qwen4-35B-A3B day-zero support"
  url: "https://vllm.ai/blog/2026-12-04-qwen4-35b-a3b"
---

## Use a workload-shaped test

Hold the model, quantisation, sampling and prompt mix constant. Compare one stream with several concurrency levels and track time to first token, time per generated token, requests per second and peak host memory. The headline number is a useful starting point, not a capacity target.
