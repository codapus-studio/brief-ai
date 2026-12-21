---
title: "Separate admission control from GPU request dispatch"
date: "2026-11-16"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "If interactive and batch requests share GPUs, sending everything straight to the next worker leaves little room for priority. The llm-d design separates deciding which requests may enter from choosing where they run, so it can queue or defer work before it reaches the accelerator. Test the two classes together under overload to see whether interactive requests stay responsive and batch jobs still make progress. This is a design for shared capacity, not a guarantee of isolation."
seoDescription: "Learn how llm-d schedules shared model inference by tenant and priority instead of relying on request arrival order."
evidence: "Archive reading · llm-d project architecture guidance."
source:
  title: "llm-d: Multi-Tenant and Multi-Priority Model Serving"
  url: "https://llm-d.ai/blog/multi-tenant-multi-priority-model-serving-llm-d"
---

## Engineering takeaway

Test interactive and batch classes together. Define what each class should do under pressure, then hold GPU count fixed and verify whether interactive latency holds without indefinitely starving batch work.
