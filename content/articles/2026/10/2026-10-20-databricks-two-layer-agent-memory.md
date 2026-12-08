---
title: "Separate the agent transcript from durable memory"
date: "2026-10-20"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "Databricks distinguishes a session transcript from a smaller record of durable preferences, facts and procedures. A background process distils the raw record, removes duplicates and handles newer information that contradicts older memories. This makes agent memory an explicit data lifecycle instead of a side effect of answering a prompt. Vendor-reported gains are specific to its test environment and should not be assumed for another product."
seoDescription: "Databricks distinguishes a session transcript from a smaller record of durable preferences, facts and procedures."
evidence: "Archive reading · Vendor implementation and evaluation."
source:
  title: "Databricks: Introducing Agent Memory"
  url: "https://www.databricks.com/blog/introducing-agent-memory-databricks"
---

## Engineering takeaway

Define who may write, inspect and delete a durable memory. Test a genuine change of preference, contradictory evidence and a deletion request; inspect both the visible behaviour and the underlying stores.
