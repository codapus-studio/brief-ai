---
title: "vLLM adapts its serving engine for GLM-5.4's repeated decoder layers"
date: "2026-12-25"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "The vLLM team describes how it serves GLM-5.4, a mixture-of-experts model with 754 billion total parameters and about 32 billion active parameters per token. The model stores 78 decoder layers but executes 106 because it reuses a middle block twice. The team reports faster decoding with a specialized path on GB300 hardware. The engineering lesson is that parameter count alone does not determine serving cost: layer execution, cache layout, communication and workload concurrency all matter."
evidence: "23 December 2026 original vLLM engineering blog; provider-reported hardware and AgentX replay measurements, not independently verified production results."
source:
  title: "Inferact and the vLLM team: GLM-5.4 on vLLM: Day-0 Support for Large Looped Model"
  url: "https://vllm.ai/blog/2026-12-23-glm54-day0"
---

## More execution without more stored weights

The middle 28 decoder layers execute twice. vLLM creates execution slots that can refer to the same stored weights, while managing the attention cache independently for those slots. Sharing weights avoids duplicating the checkpoint, but repeating the layers still performs additional work. The second pass uses a short window of its own cache and selected positions from the first pass.

## Measurements worth reading carefully

The optimized decode step decreased from 12.80 ms to 8.90 ms at one concurrent session and from 28.64 ms to 24.69 ms at 16 sessions in a GB300 setup with the MXFP8 checkpoint and speculative decoding. The larger AgentX experiment achieved 465 tokens/s per user (expressed as inverse P90 inter-token latency) for one session using twelve GPUs. Its 65,600 tokens/s/GPU high-concurrency result includes input and output tokens. The replay has a high prefix-cache hit rate, and speculative acceptance lengths were synthetic rather than measured on the replay itself.

## Engineering reading

When comparing engines, record actual memory allocated for weights and KV cache, hardware count, and per-user token speed alongside latency and cost per completed task. These are configuration-specific results, not estimates of local hardware requirements or universal task speed.
