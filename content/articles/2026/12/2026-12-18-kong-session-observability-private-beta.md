---
title: "Kong previews session-level observability at the AI gateway"
date: "2026-12-18"
importance: C
editorialType: News
topic: "AI"
summary: "Kong opened a private beta that groups observed AI model and tool interactions by session instead of treating them as unrelated gateway requests. Operators can inspect captured turns and alert on signals such as latency, repeated tool failures or cache changes. It is not evidence that the gateway sees off-path work or can tell whether a task achieved its intended result."
seoDescription: "Kong’s private beta groups AI gateway telemetry by session. Task outcomes still need application-side evidence."
evidence: "Kong announcement dated 17 December; private beta and vendor-described features, not an independent coverage test."
source:
  title: "Kong: Introducing Advanced AI Observability"
  url: "https://konghq.com/blog/product-releases/ai-observability"
---

## What changes

A series of successful HTTP calls can still end with an unresolved task. Session correlation makes that easier to investigate and links usage estimates to the interaction that incurred them. Inputs and outputs are visible only where supported and enabled.

## What to check

Before using gateway sessions as an alerting source, trace one workflow with an off-gateway tool and verify which steps appear. Emit a separate application outcome rather than equating a successful last request with a completed task.
