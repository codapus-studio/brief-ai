---
title: "Pick a trace based on the production question you need answered"
date: "2026-11-09"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "The llm-d team points out why a loop of synthetic prompts is a poor proxy for agent traffic: it can miss repeated context, tool delays and simultaneous sessions. Their guide pairs trace datasets with replay tools and asks which details must survive the recording. It is not a single benchmark result. It is a useful way to determine whether your test can answer a capacity, latency or regression question at all."
seoDescription: "llm-d explains why realistic agent load tests need timing, repeated context and concurrent sessions, not just synthetic prompts."
evidence: "Archive reading · Technical guide to trace datasets and replay tools."
source:
  title: "llm-d: From agent traces to replay"
  url: "https://llm-d.ai/blog/from-agent-traces-to-replay"
---

## Engineering takeaway

Choose a representative session trace and record inter-arrival times and turn boundaries. Replay the same sessions once in order and once shuffled; compare cache hits and the first-token p95.
