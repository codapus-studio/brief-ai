---
title: "Scale the media encoder separately from text generation"
date: "2026-11-11"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "A multimodal request has work to do before it reaches the language model. The vLLM team describes splitting media encoding, prompt processing and response generation, including a downstream path that uses remote embeddings and layout metadata instead of preprocessing the media again. Separate pools can help when image or video demand moves independently, but introduce network, routing and cache dependencies that a single-process service does not have."
seoDescription: "A multimodal request has work to do before it reaches the language model."
evidence: "Archive reading · vLLM community implementation write-up."
source:
  title: "vLLM Blog: Encoder Disaggregation in vLLM"
  url: "https://vllm.ai/blog/2026-11-11-encoder-disaggregation-epd"
---

## Engineering takeaway

Replay the same text workload while increasing image size and image frequency. Watch encoder queueing, transfer latency and time to first token; scale the stage that actually saturated.
