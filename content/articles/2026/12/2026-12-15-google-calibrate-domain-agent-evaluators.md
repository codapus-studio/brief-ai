---
title: "Google shows why an agent judge needs domain labels"
date: "2026-12-15"
importance: C
editorialType: Engineering
topic: AI
summary: "Google's guide shows why it's worth testing an agent grader against examples people have labelled. Say 18 of 20 sessions are good: a grader that passes everything gets 90% agreement but misses both failures. That's a teaching example, not a measured result. Use direct rules for things you can check in the trace and count missed failures separately from false alarms."
seoDescription: "Google shows why an agent judge needs domain labels. See the engineering implications and limits."
evidence: "First-party implementation guide, 14 December; illustrative figures, not a benchmark."
source:
  title: "Google Developers · Tuning evaluation metrics to your agent’s domain"
  url: "https://developers.googleblog.com/en/tuning-evaluation-metrics-to-your-agents-domain/"
---

Make the simplest rule a direct check where the trace contains the answer. For example, check whether a required evidence lookup ran before asking a model to score the quality of the explanation. If the trace doesn’t contain enough evidence, keep that absence visible rather than guessing.

## Engineering reading

Create a small labelled set with obvious failures, borderline cases and successful runs. Score misses and false alarms separately. Freeze the judge and rules for a comparison so an apparent improvement cannot come from changing the grader.
