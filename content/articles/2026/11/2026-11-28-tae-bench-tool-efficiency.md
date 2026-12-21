---
title: "A passing agent can still take an expensive route"
date: "2026-11-28"
published: "2026-12-03"
importance: A
editorialType: Research
topic: AI
summary: "An agent can get the answer right and still make calls it didn't need. TAE-Bench checks which facts the agent found along the way and accepts more than one tool sequence when it supplies the same evidence. I'd use that approach to check correctness first, then count unnecessary calls and measure their cost. The paper covers 191 tasks in a shared test harness, so the results don't tell us how the agents will behave with a different set of production tools."
seoDescription: "Yu Liu and co-authors evaluate final answers and the intermediate evidence gathered to reach them."
evidence: "Archive reading · Research preprint; shared harness with 191 benchmark tasks."
source:
  title: "TAE-Bench: Beyond Task Success"
  url: "https://arxiv.org/abs/2611.38972"
---

## Engineering takeaway

An evidence graph is a map of facts the agent needs and the intermediate results that demonstrate them. Add an evidence check to an existing eval, then report correctness separately from redundant calls or latency. Reward the evidence obtained, not a particular order of calls.
