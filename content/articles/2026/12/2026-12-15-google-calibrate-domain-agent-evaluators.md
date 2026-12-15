---
title: "Google shows why an agent judge needs domain labels"
date: "2026-12-15"
importance: C
editorialType: Engineering
topic: AI
summary: "Google’s engineering guide starts with general-purpose trace grading, then splits domain-specific checks into rules and model judgments. It recommends calibrating the judgments against human-labelled sessions and counting missed failures separately from false alarms. Its example illustrates the problem: a judge that passes all 20 sessions can agree with 18 correct labels while missing both failures. The 90% is a teaching example, not a measured result."
seoDescription: "Google shows why an agent judge needs domain labels. See the engineering implications and limits."
evidence: "First-party implementation guide, 14 December; illustrative figures, not a benchmark."
source:
  title: "Google Developers · Tuning evaluation metrics to your agent’s domain"
  url: "https://developers.googleblog.com/en/tuning-evaluation-metrics-to-your-agents-domain/"
---

Make the simplest rule a direct check where the trace contains the answer. For example, check whether a required evidence lookup ran before asking a model to score the quality of the explanation. If the trace doesn’t contain enough evidence, keep that absence visible rather than guessing.

## Engineering reading

Create a small labelled set with obvious failures, borderline cases and successful runs. Score misses and false alarms separately. Freeze the judge and rules for a comparison so an apparent improvement cannot come from changing the grader.
