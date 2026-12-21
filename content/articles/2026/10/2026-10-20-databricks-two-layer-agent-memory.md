---
title: "Separate the agent transcript from durable memory"
date: "2026-10-20"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "Databricks keeps the raw conversation separate from the preferences, facts and procedures it wants the agent to remember later. A background process picks out useful information, removes duplicates and handles newer information that clashes with an older entry. That makes memory a store you can inspect and test, not something you have to guess from the next answer. The reported gains belong to Databricks’ test setup."
seoDescription: "Databricks distinguishes a session transcript from a smaller record of durable preferences, facts and procedures."
evidence: "Archive reading · Vendor implementation and evaluation."
source:
  title: "Databricks: Introducing Agent Memory"
  url: "https://www.databricks.com/blog/introducing-agent-memory-databricks"
---

## Engineering takeaway

Define who may write, inspect and delete a durable memory. Test a genuine change of preference, contradictory evidence and a deletion request; inspect both the visible behaviour and the underlying stores.
