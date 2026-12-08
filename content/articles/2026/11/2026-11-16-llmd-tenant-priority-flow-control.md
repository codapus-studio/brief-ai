---
title: "Separate admission control from GPU request dispatch"
date: "2026-11-16"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "The llm-d team describes how a shared inference pool can treat tenant and priority as scheduling inputs rather than dispatching everything immediately in arrival order. Decoupling admission from worker placement gives the control plane a chance to queue or defer work before it competes on an accelerator. The design does not imply perfect isolation: when two traffic classes share scarce capacity, a platform team still needs explicit overload behaviour and meaningful service targets."
seoDescription: "Learn how llm-d schedules shared model inference by tenant and priority instead of relying on request arrival order."
evidence: "Archive reading · llm-d project architecture guidance."
source:
  title: "llm-d: Multi-Tenant and Multi-Priority Model Serving"
  url: "https://llm-d.ai/blog/multi-tenant-multi-priority-model-serving-llm-d"
---

## Engineering takeaway

Test interactive and batch classes together. Define what each class should do under pressure, then hold GPU count fixed and verify whether interactive latency holds without indefinitely starving batch work.
