---
title: "OpenAI turns performance alerts into repeatable investigations"
date: "2026-11-19"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "OpenAI turned recurring performance alerts into a workflow that gives Codex the investigation context and tests it on past regressions. The useful part is making the evidence requirements explicit, including when an incident needs a human. Replay closed alerts to check whether the workflow identifies the affected change and points to the right telemetry. Getting yesterday’s incidents right doesn’t make it reliable when monitoring or ownership changes."
seoDescription: "OpenAI used Codex to repeat performance investigations and tested its diagnostic workflow against past regressions."
evidence: "Archive reading · Internal operations case study and retrospective evaluation."
source:
  title: "OpenAI: How Performance Factory keeps ChatGPT fast"
  url: "https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/"
---

## Engineering takeaway

Build a replay set from closed alerts with a known explanation. Score whether the investigation identifies the affected change and cites the evidence, then separately measure whether it knows when to escalate.
