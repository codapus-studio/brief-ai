---
title: "Why distributed inference needs more than round-robin"
date: "2026-10-20"
published: "2026-12-03"
importance: A
editorialType: News
topic: AI
summary: "Routing every request to the next available replica can make a server reread the same conversation history. The llm-d 1.0 launch shows how its Kubernetes stack can route repeat prompts to workers that already have that state, store it at different tiers and manage competing traffic. Put interactive requests alongside a burst of batch jobs to see whether it helps your users. Google’s demo isn’t a promise of the same gains on your hardware."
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
