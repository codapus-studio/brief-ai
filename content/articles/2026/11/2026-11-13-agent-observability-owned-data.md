---
title: "Google’s agent observability puts telemetry into tables you own"
date: "2026-11-13"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "Google Cloud describes exporting telemetry for its data agents and supported custom agents to BigQuery tables the customer owns. That gives an operations team a way to connect tool calls with cost, data access or evaluation results in its own reporting. Before enabling the export, decide which fields you need and which may contain sensitive data. Owning the table doesn’t decide who should be allowed to query it or how long it should retain a trace."
seoDescription: "Google Cloud describes capturing telemetry from its data agents and supported custom agents into customer-owned BigQuery tables."
evidence: "Archive reading · Google Cloud product and architecture write-up."
source:
  title: "Google Cloud: Agent observability and governance across BigQuery and Looker"
  url: "https://cloud.google.com/blog/products/data-analytics/enterprise-ai-agent-observability-with-bigquery-and-looker"
---

## Engineering takeaway

Define a trace schema that uses IDs, timings, tool types and outcomes. Add sensitive payloads only when required, with separate access controls and an explicit retention policy.
