---
title: "Kinference moves tenant controls out of the model server"
date: "2026-11-04"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "Kinference is presented as an inference control plane for vLLM and Kubernetes. It combines tenant-facing controls such as token rate limits and usage accounting with inference-aware load balancing and policy. That separation gives platform teams a place to enforce a shared policy without adding the same code to every model service. The launch post describes project capabilities; it is not evidence that the controls match a particular billing or tenancy model."
seoDescription: "Kinference is presented as an inference control plane for vLLM and Kubernetes."
evidence: "Archive reading · Open-source project introduction."
source:
  title: "vLLM Blog: Introducing Kinference"
  url: "https://vllm.ai/blog/2026-11-04-introducing-kinference"
---

## Engineering takeaway

Run two tenants against a single pool with different quotas. Verify both the admitted requests and the recorded usage when one tenant sends a burst of long prompts.
