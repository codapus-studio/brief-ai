---
title: "vLLM-Router schedules entire agent sessions, not just requests"
date: "2026-12-29"
importance: "A"
editorialType: "Engineering"
topic: "AI"
summary: "The vLLM-Router team compared session-aware scheduling with its previous consistent-hashing router on a multi-turn coding workload. At 128 concurrent sessions on 16 H20-3e GPUs, both had roughly 95% prefix-cache reuse, but the experimental router reduced mean time to first token from 21.23 to 15.65 seconds. Overall request latency fell by only 1.71%, as generation after the first token took longer. The experiment shows why a high cache-hit rate is not enough to judge an inference platform. The configurations differ in more than scheduling, and each point comes from a single one-hour replay."
evidence: "28 December 2026 vLLM-Router team implementation and AgentX replay benchmarks, including experimental revisions; not a controlled ablation of scheduling alone."
source:
  title: "vLLM-Router Team: From Requests to Programs"
  url: "https://vllm.ai/blog/2026-12-28-vllm-router-agent-aware-scheduling"
support:
  - title: "Practical guide: benchmarking LLM inference"
    url: "https://ai.codapus.studio/guides/benchmarking-llm-inference/"
---

## Why a cached request still waits

An agent alternates model calls with work done by tools. When it returns to the model, many of the input tokens may already have key-value (KV) states cached on its previous worker. If too many agents return to the same worker, they can spend a long time in a queue even though they have little new prompt to process.

The experimental router groups calls by program ID. It considers the current workload, the amount of cache it can reuse, and expected context growth when it admits a session. It can also release a program's active slot when the program waits for a longer period. This is different from reserving compute for the entire lifetime of every agent.

## What the measurements show

At 128 concurrent sessions, the old router's average engine queue wait was 19.58 seconds. The authors estimate a combined gateway and engine wait of 14.14 seconds with their experimental build; the two stage means cover slightly different request sets. Output throughput was effectively unchanged. Time per output token rose from 57.86 to 65.31 ms, so the reduction in first-token latency did not translate into a similar reduction in total request latency.

The team also ran tests on Ascend hardware and a separate disaggregated configuration. The tested versions differ in worker protocol, tokenization cache and other features. Program-aware KV scheduling was subsequently merged into main, but these results should not be attributed to a single feature or assumed for every deployment.

## Engineering reading

Replay the same multi-turn workload with the same model, compute and concurrency. Measure queue delays at both gateway and engine, time to first token, output-token latency, and time to finish a complete accepted task. Test short and long tool pauses separately. A cache-hit benchmark alone can hide a scheduling bottleneck.
