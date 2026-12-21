---
title: "vLLM Semantic Router makes routing decisions easier to audit"
date: "2026-12-02"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "vLLM Semantic Router now records its routing decisions and can run a second model without showing that model's answer to the user. That makes it possible to test a cheaper route without switching live traffic over. I'd compare answer quality and tail latency as well as spend, including the cost of the router itself. The savings in the release write-up depend on which model the team compared against."
seoDescription: "vLLM Semantic Router adds routing records and shadow mode so teams can test alternative models without changing live answers."
evidence: "Open-source release · Maintainer report"
source:
  title: "vLLM Semantic Router v0.5 release analysis"
  url: "https://vllm.ai/blog/2026-12-02-v0.5-vllm-sr-ariadne-release"
support:
  - title: "Semantic Router project"
    url: "https://github.com/vllm-project/semantic-router"
---

## A rollout question

Before promoting a new route, compare cost alongside task quality and tail latency. Set a spend ceiling for shadow calls, and define an inconclusive trial separately from a pass.
