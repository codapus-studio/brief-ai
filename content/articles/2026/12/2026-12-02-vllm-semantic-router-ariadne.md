---
title: "vLLM Semantic Router makes routing decisions easier to audit"
date: "2026-12-02"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "The vLLM Semantic Router team added routing records and a shadow mode that tries alternative models without substituting their answers for the live response. That gives platform teams a way to ask why a request went to a particular model and whether a cheaper route would meet the same bar. The reported savings depend on the comparison model and must include the cost of the router’s own decisions."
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
