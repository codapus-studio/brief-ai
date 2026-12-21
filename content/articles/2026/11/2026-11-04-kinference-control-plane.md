---
title: "Kinference moves tenant controls out of the model server"
date: "2026-11-04"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "Kinference puts token quotas, usage accounting and load balancing in a shared control plane for vLLM on Kubernetes. That means each model server doesn’t need its own copy of every tenant rule. Try two tenants with different quotas, then have one send a burst of long prompts and inspect both admitted requests and recorded usage. The project introduction shows the controls it offers, not that they match your tenancy or billing rules."
seoDescription: "Kinference is presented as an inference control plane for vLLM and Kubernetes."
evidence: "Archive reading · Open-source project introduction."
source:
  title: "vLLM Blog: Introducing Kinference"
  url: "https://vllm.ai/blog/2026-11-04-introducing-kinference"
---

## Engineering takeaway

Run two tenants against a single pool with different quotas. Verify both the admitted requests and the recorded usage when one tenant sends a burst of long prompts.
