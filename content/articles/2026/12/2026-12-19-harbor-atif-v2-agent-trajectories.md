---
title: "Harbor finalizes ATIF v2.0 for portable agent traces"
date: "2026-12-19"
importance: B
editorialType: News
topic: "AI"
summary: "Harbor finalized an open format for exchanging agent run records and released its Python SDK on 18 December. ATIF v2.0 can link retries and subagent runs to their parents, and keep a tool call, its result and its error status together. That helps evaluation tooling compare runs across harnesses without rebuilding the parser for each one. The format does not replace live observability or make every converter lossless."
seoDescription: "What ATIF v2.0 records, where it complements OpenTelemetry, and what can disappear when agent logs are converted."
evidence: "Harbor release notes and a first-party Google Open Source implementation write-up, both dated 18 December."
source:
  title: "Harbor: ATIF Python SDK 2.0.0"
  url: "https://github.com/harbor-framework/atif/releases/tag/python-v2.0.0"
support:
  - title: "Google Open Source: ATIF v2.0 in practice"
    url: "https://opensource.googleblog.com/2026/12/one-open-format-for-ai-agent-trajectories-why-were-building-atif-v2-0-with-harbor.html"
---

## What shipped

Harbor's SDK reads and writes versions 1.0–1.8 and 2.0 and requires Python 3.12 or later. A harness can record events as they happen, then consolidate them into a run for offline analysis. The format can represent context compaction, branch relationships and large outputs stored outside the main trajectory.

## What to verify before adopting it

Start with a run containing one failed tool call, one retry and one child run. Check whether the conversion preserved each field your grader depends on. Harbor reports that the Codex adapter does not mark subagent sessions as such, even though the format supports the relationship. Google also notes that OpenTelemetry IDs on raw events do not automatically carry over to consolidated steps. Keep the raw events when you need that link, and set retention and redaction rules before archiving tool output.
