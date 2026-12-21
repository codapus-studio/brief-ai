---
title: "GKE model cold starts: streaming vLLM weights from Cloud Storage"
date: "2026-12-05"
importance: B
editorialType: Engineering
topic: AI
summary: "A new inference replica can't take traffic until it has loaded its model weights. Google's GKE guide shows one way to stream them from Cloud Storage into vLLM rather than treating startup time as part of token generation. I'd track Pod creation to readiness, peak host memory and first-token latency as separate numbers. A good result with one replica wouldn't tell you how the storage and network behave when a whole fleet starts together."
seoDescription: "Google’s GKE guide shows how to stream vLLM model weights from Cloud Storage and measure cold starts separately from inference latency."
evidence: "Engineering reading · Google’s June TPU integration; published GKE implementation guide."
source:
  title: "Google Cloud: Accelerate model loading on GKE with Run:ai Model Streamer"
  url: "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/persistent-volumes/run-ai-model-streamer"
support:
  - title: "vLLM: Loading models with Run:ai Model Streamer"
    url: "https://docs.vllm.ai/en/stable/models/extensions/runai_model_streamer/"
---

## Separate startup from serving

Record time from Pod creation to readiness, peak host memory during load, and first-token latency once ready. Compare the same weights and hardware under a single cold start and during a burst of simultaneous starts. A faster single replica does not establish that the object store or network will sustain a fleet scale-out.
