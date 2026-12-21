---
title: "When a full KV cache changes which inference request should go first"
date: "2026-12-14"
importance: C
editorialType: Research
topic: AI
summary: "A preprint looks at how to schedule different inference queues when they share a key-value cache of limited size. A long request can hold cache space other requests need, and bandwidth affects how fast cached state can be read. The authors derive a priority rule and prove convergence under the assumptions of a model that treats arrivals as smooth rates. That doesn’t establish better tail latency on a real GPU fleet."
seoDescription: "A preprint models inference requests as distinct queues that share a finite key-value cache."
evidence: "Dated research reading, revised 1 December; theoretical model and preprint."
source:
  title: "Li et al. · Asymptotic Optimality of cμ-Rule for LLM Inference Scheduling under Memory Constraint"
  url: "https://arxiv.org/abs/2611.04807"
support:
  - title: "Cloudflare: prefill, decode and KV-cache handoff"
    url: "https://blog.cloudflare.com/open-sourcing-infire/"
---

A long-running request carries more than its remaining token count: it may also hold memory other requests need to enter the batch. The paper’s fluid model smooths individual arrivals into rates so it can reason about that contention; its result applies to the model’s objective and assumptions.

## Research deep dive

Try a small queue simulation with short and long requests, first with ample cache and then with a tight cap. Compare queue wait by class as well as total throughput. That illustrates the trade-off; it does not reproduce the paper’s proof.
