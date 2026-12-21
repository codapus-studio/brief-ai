---
title: "Scale the media encoder separately from text generation"
date: "2026-11-11"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "In a multimodal request, images or video need processing before the language model can start answering. The vLLM team describes splitting media encoding, prompt processing and generation into stages that can scale separately. A remote encoder can send embeddings and layout information downstream so the next worker doesn’t repeat the same preprocessing. Before adding another pool, measure encoder queues and transfer time as image traffic rises; the network may change where the bottleneck sits."
seoDescription: "A multimodal request has work to do before it reaches the language model."
evidence: "Archive reading · vLLM community implementation write-up."
source:
  title: "vLLM Blog: Encoder Disaggregation in vLLM"
  url: "https://vllm.ai/blog/2026-11-11-encoder-disaggregation-epd"
---

## Engineering takeaway

Replay the same text workload while increasing image size and image frequency. Watch encoder queueing, transfer latency and time to first token; scale the stage that actually saturated.
