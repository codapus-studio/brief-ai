---
title: "When concurrent agent work turns Git into a platform bottleneck"
date: "2026-11-02"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "OpenAI built a Git backend around concurrent pushes to many branches and higher download throughput while retaining Git client and protocol compatibility. The interesting trade-off is that ordering unrelated ref writes through one coordination point can preserve a convenient global view but constrains concurrency. Pando is an internal monorepo design, not a reason to replace ordinary Git hosting. Its workload measurements are the part worth borrowing."
seoDescription: "OpenAI built a Git backend around concurrent pushes to many branches and higher download throughput while retaining Git client and protocol compatibility."
evidence: "Archive reading · OpenAI’s internal source-control engineering case study."
source:
  title: "OpenAI: Scaling Git at OpenAI"
  url: "https://openai.com/index/scaling-git-at-openai/"
---

## Engineering takeaway

Separate busy-repo metrics for concurrent ref updates, transfer throughput and time spent waiting on coordination. Before redesigning storage, check whether independent pushes actually contend with each other.
