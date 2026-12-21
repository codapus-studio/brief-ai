---
title: "Kong previews session-level observability at the AI gateway"
date: "2026-12-18"
importance: C
editorialType: News
topic: "AI"
summary: "Kong's private beta groups model requests and tool calls into sessions, so you can see which turn led to a slow response or repeated tool failure. That view is useful when each gateway request looks fine on its own. Check which steps the gateway actually sees, especially when tools run elsewhere. A clean trace still doesn't tell you whether the user's task got done."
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
