---
title: "Google’s agent observability puts telemetry into tables you own"
date: "2026-11-13"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "Google Cloud describes capturing telemetry from its data agents and supported custom agents into customer-owned BigQuery tables. This is useful because platform operators need to join tool traces with request cost, data access and evaluation outcomes, not simply look at attractive trace charts. The design still leaves the customer responsible for deciding which sensitive fields get recorded and who can query them; enabling export alone does not solve governance."
seoDescription: "Google Cloud describes capturing telemetry from its data agents and supported custom agents into customer-owned BigQuery tables."
evidence: "Archive reading · Google Cloud product and architecture write-up."
source:
  title: "Google Cloud: Agent observability and governance across BigQuery and Looker"
  url: "https://cloud.google.com/blog/products/data-analytics/enterprise-ai-agent-observability-with-bigquery-and-looker"
---

## Engineering takeaway

Define a trace schema that uses IDs, timings, tool types and outcomes. Add sensitive payloads only when required, with separate access controls and an explicit retention policy.
