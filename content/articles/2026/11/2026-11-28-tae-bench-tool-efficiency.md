---
title: "A passing agent can still take an expensive route"
date: "2026-11-28"
published: "2026-12-03"
importance: A
editorialType: Research
topic: AI
summary: "Yu Liu and co-authors evaluate final answers and the intermediate evidence gathered to reach them. In TAE-Bench, several valid tool sequences can satisfy the same evidence check, so a system does not have to mimic one ideal trace to get credit. For platform engineers, that is a useful way to spot redundant work without turning the test into a scripted workflow. The comparison uses a shared harness and task environment; it does not tell you how the same models will behave under your production tools or budgets."
seoDescription: "Yu Liu and co-authors evaluate final answers and the intermediate evidence gathered to reach them."
evidence: "Archive reading · Research preprint; shared harness with 191 benchmark tasks."
source:
  title: "TAE-Bench: Beyond Task Success"
  url: "https://arxiv.org/abs/2611.38972"
---

## Engineering takeaway

An evidence graph is a map of facts the agent needs and the intermediate results that demonstrate them. Add an evidence check to an existing eval, then report correctness separately from redundant calls or latency. Reward the evidence obtained, not a particular order of calls.
