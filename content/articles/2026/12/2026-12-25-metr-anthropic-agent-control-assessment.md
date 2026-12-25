---
title: "METR's independent assessment finds gaps in Anthropic's internal agent oversight"
date: "2026-12-25"
importance: "A"
editorialType: "Research"
topic: "AI"
summary: "METR reviewed Anthropic's internal agent controls between October and December, with unusually broad access to the company's systems. In a controlled test of 861 carefully designed agent activity traces, only 2% reached human reviewers through the main after-the-fact monitoring pipeline, and none were escalated. The concern is not that agents have already deliberately sabotaged the company, but that model-based oversight alone may not enforce a reliable security boundary. The assessment covers a specific period and does not establish how the same systems operate today."
evidence: "22 December 2026 independent METR assessment; controlled human-designed tests against the production monitoring pipeline, not observed malicious incidents or a current live-system audit."
source:
  title: "METR: Independent Assessment of Anthropic’s Agent Control and Monitoring Systems"
  url: "https://metr.org/blog/2026-12-22-anthropic-control-assessment/"
support:
  - title: "AI Brief practical guide: evaluating AI agents"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## What the researchers tested

METR researchers David Rein, Asa Cooper Stickland and Hjalmar Wijk assessed two distinct layers of protection: classifiers that decide whether a proposed action may proceed, and monitors that review activity later. The report found weaknesses in both during its assessment window. Of the 861 carefully constructed traces, 15% were stopped by one of the active blocking classifiers. Approximately 2% were surfaced for human review through the asynchronous pipeline; none was escalated. These were human-designed tests, not an estimate of the probability of a real incident.

## What this tells us about agent platforms

A tool approval model can help decide whether an operation looks suspicious, but an independent authorization service should determine whether the operation is permitted at all. The execution identity should not be able to modify its own policy or audit records. Test whether telemetry captures the actual effect of an action, not only what the agent reported.

## Where the evidence stops

METR did not evaluate a complete autonomous sabotage chain or conclude that models were motivated to attempt one. The human testers had advantages that deployed models might not have. Other detection systems were not assessed in the same depth, and Anthropic made changes during the study. This is a valuable independent examination of controls as they were during the assessment period, not proof of present-day vulnerabilities or intentional misconduct.
