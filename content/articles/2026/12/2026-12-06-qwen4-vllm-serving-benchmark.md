---
title: "Qwen4 on vLLM: what a 514 tokens/s benchmark actually measures"
date: "2026-12-06"
importance: A
editorialType: Engineering
topic: AI
summary: "The vLLM team added support for Qwen4-35B-A3B across several accelerator families. Its 514 tokens per second figure is for one request on one NVIDIA B300 using the FP8 checkpoint, selected prompts and recommended sampling settings. That answers how quickly one stream can generate tokens under those conditions, not what a production endpoint can sustain with many users. The serving notes also describe keeping the model’s additional N-gram embeddings in host memory, making CPU memory and transfer behaviour part of the deployment decision."
seoDescription: "Read vLLM’s Qwen4 single-request throughput result in context, and see what to measure before choosing GPU capacity."
evidence: "Release engineering · 4 December; vLLM team measurements, single request on one B300."
source:
  title: "vLLM and Inferact: Qwen4-35B-A3B day-zero support"
  url: "https://vllm.ai/blog/2026-12-04-qwen4-35b-a3b"
---

## Use a workload-shaped test

Hold the model, quantisation, sampling and prompt mix constant. Compare one stream with several concurrency levels and track time to first token, time per generated token, requests per second and peak host memory. The headline number is a useful starting point, not a capacity target.
