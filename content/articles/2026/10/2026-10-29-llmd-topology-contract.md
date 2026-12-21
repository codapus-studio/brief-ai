---
title: "Disaggregated inference makes topology a first-class contract"
date: "2026-10-29"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "If one worker reads the prompt and another generates the answer, the cached prompt state has to move between them. The llm-d team’s GKE example shows why the placement of those workers and the network path between them belong in the serving design. Compare nearby and cross-zone placements before settling on a default. This is a GKE case study, not a placement rule for every Kubernetes cluster."
seoDescription: "The llm-d team treats the placement of prompt-processing and response-generation workers as part of the serving interface, not a scheduling afterthought."
evidence: "Archive reading · Project engineering write-up on GKE."
source:
  title: "llm-d: Topology as an End-to-End Contract"
  url: "https://llm-d.ai/blog/topology-as-an-end-to-end-contract"
---

## Engineering takeaway

Draw the request path and mark both worker placement and the route taken by cached state. Test an otherwise identical cross-zone placement before making it the default.
