---
title: "Disaggregated inference makes topology a first-class contract"
date: "2026-10-29"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "The llm-d team treats the placement of prompt-processing and response-generation workers as part of the serving interface, not a scheduling afterthought. Once those phases run separately, the cached prompt state has to move between them, so physical and network placement can matter to user-facing latency. This case study is specifically about llm-d on GKE; it does not establish that the same placement rules fit every cluster."
seoDescription: "The llm-d team treats the placement of prompt-processing and response-generation workers as part of the serving interface, not a scheduling afterthought."
evidence: "Archive reading · Project engineering write-up on GKE."
source:
  title: "llm-d: Topology as an End-to-End Contract"
  url: "https://llm-d.ai/blog/topology-as-an-end-to-end-contract"
---

## Engineering takeaway

Draw the request path and mark both worker placement and the route taken by cached state. Test an otherwise identical cross-zone placement before making it the default.
