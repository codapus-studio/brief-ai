---
title: "OpenAI turns performance alerts into repeatable investigations"
date: "2026-11-19"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "OpenAI describes turning repeated performance investigations into a Codex workflow, testing the diagnostic skill against past regressions and using subscriptions to start work on new signals. The useful pattern is to make the trigger, investigation context and expected diagnostic evidence explicit. Success on historical latency and availability cases does not establish that a workflow can explain every future incident, especially after telemetry, ownership or product behaviour changes."
seoDescription: "OpenAI used Codex to repeat performance investigations and tested its diagnostic workflow against past regressions."
evidence: "Archive reading · Internal operations case study and retrospective evaluation."
source:
  title: "OpenAI: How Performance Factory keeps ChatGPT fast"
  url: "https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/"
---

## Engineering takeaway

Build a replay set from closed alerts with a known explanation. Score whether the investigation identifies the affected change and cites the evidence, then separately measure whether it knows when to escalate.
