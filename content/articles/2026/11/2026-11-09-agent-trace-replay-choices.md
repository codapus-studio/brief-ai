---
title: "Pick a trace based on the production question you need answered"
date: "2026-11-09"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "A loop of independent prompts won’t show how real agents reuse the same history, wait on tools or overlap with other sessions. The llm-d guide compares trace datasets and replay tools so you can choose what your test needs to preserve. To see the difference, replay the same sessions in order and shuffled, then compare cache hits and first-token latency. The guide helps you build a test; it isn’t a benchmark result by itself."
seoDescription: "llm-d explains why realistic agent load tests need timing, repeated context and concurrent sessions, not just synthetic prompts."
evidence: "Archive reading · Technical guide to trace datasets and replay tools."
source:
  title: "llm-d: From agent traces to replay"
  url: "https://llm-d.ai/blog/from-agent-traces-to-replay"
---

## Engineering takeaway

Choose a representative session trace and record inter-arrival times and turn boundaries. Replay the same sessions once in order and once shuffled; compare cache hits and the first-token p95.
