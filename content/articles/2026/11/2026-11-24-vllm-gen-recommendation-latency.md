---
title: "Why generative recommendations need their own latency test"
date: "2026-11-24"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "A recommendation request can return several possible item IDs instead of one long answer. vLLM-GR keeps multiple candidates in play, can limit them to items in the catalogue, and reuses work they have in common. A chat benchmark won't tell you how that behaves at peak traffic. I'd vary the number of candidates while holding the batch load steady, then check whether the extra candidates improve recommendations enough to pay for the added work."
seoDescription: "The vLLM-GR team describes an inference path for generative recommendation where a request can return several candidate item identifiers."
evidence: "Archive reading · Project announcement and workload-specific benchmarks."
source:
  title: "vLLM Blog: Announcing vLLM-GR"
  url: "https://vllm.ai/blog/2026-11-24-vllm-gr-announcement"
---

## Engineering takeaway

Compare tail latency and valid-catalogue coverage as you change beam width. Keep request history and batch load fixed and check whether extra candidates improve the recommendation instead of simply consuming more accelerator time.
