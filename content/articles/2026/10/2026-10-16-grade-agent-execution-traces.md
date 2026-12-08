---
title: "Grade what the agent did, not what it said"
date: "2026-10-16"
published: "2026-12-03"
importance: A
editorialType: Engineering
topic: AI
summary: "When Google Cloud evaluated a developer plugin, a grader reading only final replies marked three cases as failures. Casey West reports that the tool logs showed the required actions had actually happened. That matters if your release gate needs to prove that an agent ran a check, scoped a query or waited for an asynchronous result. This is a small internal case study, not a general error-rate estimate. Its value is the distinction between judging the execution and judging how the answer explains it."
seoDescription: "When Google Cloud evaluated a developer plugin, a grader reading only final replies marked three cases as failures."
evidence: "Archive reading · Engineering case study; the initial suite had eleven prompts."
source:
  title: "Google Cloud: Four evaluation engineering lessons"
  url: "https://cloud.google.com/blog/topics/developers-practitioners/four-eval-engineering-lessons"
---

## Engineering takeaway

Try two independent assertions on the same saved trace: one checks whether the expected action occurred; the other checks whether the user received a clear account of the result. Add a case where two calls run in parallel so the grader cannot assume a flat list represents execution order.
