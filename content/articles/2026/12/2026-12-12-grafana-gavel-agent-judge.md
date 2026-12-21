---
title: "Grafana releases Gavel models for grading agent sessions"
date: "2026-12-12"
importance: B
editorialType: News
topic: AI
summary: "Grafana released downloadable Flash and Nano versions of Gavel-1, which grades whether an agent did the job it was given. The full model remains in private preview in Grafana Cloud. Try the downloadable models on your own labelled traces, especially where a task depends on a tool action the judge needs to verify. Grafana’s internal results don’t tell you how those versions will perform on your application."
seoDescription: "Grafana releases smaller downloadable models for scoring agent sessions. Use labelled traces to test verdicts and catch missing evidence."
evidence: "Open weights for Flash and Nano; full model in private preview. Benchmark figures are vendor-reported."
source:
  title: "Introducing Grafana Gavel-1"
  url: "https://grafana.com/blog/introducing-gavel-1/"
support:
  - title: "Grafana Cloud: judge task completion"
    url: "https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/evaluate-and-improve/judge-task-completion-with-gavel-1/"
---

Grafana’s 10 December release splits an evaluation task out of the main agent: a dedicated model reads the conversation and estimates whether the task was completed. It is not a verifier of side effects on its own. The headline benchmark uses Grafana’s own test set, and results for the full model should not be read as results for Flash or Nano.

## Check the evidence before trusting the score

In Grafana Cloud, the highest-probability class can be `pass` while the evaluator’s verdict is still failing: a pass needs at least 50% probability. The Cloud service also keeps the start and end of an oversized request while dropping some of the middle. If completion depends on two external writes, pass compact, independently checked receipts for both. Then test a trace with one receipt missing to see whether the judge catches it.
