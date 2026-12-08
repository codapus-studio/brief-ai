---
title: "Why distributed inference needs more than round-robin"
date: "2026-10-20"
published: "2026-12-03"
importance: A
editorialType: News
topic: AI
summary: "The llm-d 1.0 launch describes a Kubernetes serving stack that routes repeated prompt prefixes towards replicas that already hold their attention state. It combines cache-aware routing, tiered storage for that state, and controls for competing traffic. A practical reason to care: bursty batch agents can otherwise make interactive users wait for work they did not cause. Google showed these features on its own infrastructure, so the part to borrow is the measurement plan, not an assumption that the same gains will hold on your models and hardware."
seoDescription: "The llm-d 1.0 launch describes a Kubernetes serving stack that routes repeated prompt prefixes towards replicas that already hold their attention state."
evidence: "Archive reading · Release announcement and vendor demonstration, not an independent benchmark."
source:
  title: "Google Cloud: Announcing llm-d 1.0"
  url: "https://cloud.google.com/blog/topics/ai-infrastructure/llm-d-1-0-an-open-source-stack-for-distributed-inference"
support:
  - title: "llm-d architecture proposal"
    url: "https://llm-d.ai/docs/0.7/proposals/llm-d"
---

## Engineering takeaway

KV cache is saved attention state the model can reuse instead of recomputing a prompt prefix. Try replaying identical interactive requests under a burst of batch jobs. Compare uncached and cache-aware routing on first-token latency, queue depth and cache hits at the same concurrency.
