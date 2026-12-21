---
title: "AMD tests routing each agent session to the same prefill GPU"
date: "2026-12-21"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "AMD replayed coding-agent traces on a split prompt-processing and generation setup for GLM-5.3-FP8. At four concurrent sessions, sending each session back to the same prefill GPU raised the prefix-cache hit rate from 71% to 94% and reduced median time to first token from 7.81 to 2.11 seconds. Per-user generation speed was largely unchanged. The numbers describe one two-node setup and use router changes that were under review at publication."
seoDescription: "AMD measured how session affinity changed cache hits and first-token latency on a split GLM-5.3-FP8 deployment across 16 MI300X GPUs."
evidence: "18 December 2026 AMD engineering measurements using replayed AgentX traces, not a production SLA."
source:
  title: "AMD ROCm: One Model, Two Service-Level Objectives"
  url: "https://rocm.blogs.amd.com/artificial-intelligence/glm53-wideep-mi300x/README.html"
---

## Why routing mattered

Prefill processes the input before generation begins. On a multi-turn agent task, much of that input repeats the previous turns. AMD kept each session on a consistent prefill GPU so it could reuse that work, while distributing decode separately. At concurrency four, the 90th-percentile time to first token fell from 23.7 to 5.5 seconds in the same comparison. The benefit was in getting started, not generating each subsequent token faster.

## What to try

When comparing routing policies, keep the prompt trace, model, budgets and serving topology fixed. Then add cold starts or bursty arrivals to see whether concentrating work on hot replicas worsens tails. Don't compare the article's other recipe directly: it was designed for batched throughput and uses a different workload and target.
