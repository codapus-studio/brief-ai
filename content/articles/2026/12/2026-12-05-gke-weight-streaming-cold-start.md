---
title: "GKE model cold starts: streaming vLLM weights from Cloud Storage"
date: "2026-12-05"
importance: B
editorialType: Engineering
topic: AI
summary: "Google’s GKE guide shows how to load safetensors weights from Cloud Storage using Run:ai Model Streamer and vLLM. This addresses a different delay from slow token generation: a new replica needs its weights available before it can serve traffic. It is a useful reference for measuring whether a startup bottleneck sits in storage, host memory or accelerator initialization. The guide describes a particular deployment path, not a portable performance guarantee for your storage or hardware."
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
