---
title: "Grade what the agent did, not what it said"
date: "2026-10-16"
published: "2026-12-03"
importance: A
editorialType: Engineering
topic: AI
summary: "Casey West’s team had 11 prompts in an early evaluation of a developer plugin. A grader reading only the final reply marked three cases as failures, but the tool logs showed that the required actions had actually run. A release test should check both things: did the agent do the work, and did it tell the user what happened? This was one small internal test, not an estimate of how often graders get it wrong."
seoDescription: "When Google Cloud evaluated a developer plugin, a grader reading only final replies marked three cases as failures."
evidence: "Archive reading · Engineering case study; the initial suite had eleven prompts."
source:
  title: "Google Cloud: Four evaluation engineering lessons"
  url: "https://cloud.google.com/blog/topics/developers-practitioners/four-eval-engineering-lessons"
---

## Engineering takeaway

Try two independent assertions on the same saved trace: one checks whether the expected action occurred; the other checks whether the user received a clear account of the result. Add a case where two calls run in parallel so the grader cannot assume a flat list represents execution order.
