---
title: "When concurrent agent work turns Git into a platform bottleneck"
date: "2026-11-02"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "OpenAI built Pando for a monorepo with many agents pushing to different branches at the same time. It keeps Git client compatibility while aiming for higher download throughput and less contention between unrelated pushes. Before changing Git hosting, measure whether separate branch updates actually wait on the same coordination point in your repo. Pando solves a problem OpenAI was seeing internally; an ordinary repository may not have it."
seoDescription: "OpenAI built a Git backend around concurrent pushes to many branches and higher download throughput while retaining Git client and protocol compatibility."
evidence: "Archive reading · OpenAI’s internal source-control engineering case study."
source:
  title: "OpenAI: Scaling Git at OpenAI"
  url: "https://openai.com/index/scaling-git-at-openai/"
---

## Engineering takeaway

Separate busy-repo metrics for concurrent ref updates, transfer throughput and time spent waiting on coordination. Before redesigning storage, check whether independent pushes actually contend with each other.
