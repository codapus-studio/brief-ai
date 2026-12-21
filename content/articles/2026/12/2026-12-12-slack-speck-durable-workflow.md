---
title: "Slack rebuilt its coding agent without changing where engineers work"
date: "2026-12-12"
importance: B
editorialType: Engineering
topic: AI
summary: "Slack changed what runs Speck, its internal coding agent, without changing where engineers work with it. Slack Code channels stayed in place while the team moved from an SDK sidecar to a runtime built around a durable workflow engine, an open-source agent framework and Slack-specific tools. The move to microVMs was still underway at publication. The pull-request count shows adoption, not how much faster or better people worked."
seoDescription: "Slack kept the coding-agent interface stable while replacing its backend with durable workflows. Its planned microVM migration is separate."
evidence: "First-hand engineering case study, published 9 December. Reported pull-request volume is adoption evidence, not a productivity or quality measurement."
source:
  title: "Speck: We moved the agent, not the work"
  url: "https://slack.engineering/speck-we-moved-the-agent-not-the-work/"
support:
  - title: "Temporal: durable agent infrastructure"
    url: "https://temporal.io/blog/temporal-agent-harness-durable-agent-infrastructure"
---

Slack’s article separates the collaboration surface from the process that runs the agent. A channel can remain the place to see a task and review its changes even when the execution engine underneath it changes. The team reports more than 5,000 merged pull requests through Speck in the first week of December; it does not measure the counterfactual time or quality of the same work done without it.

## Engineering reading

List which parts of an agent task must survive a process restart: task identity, workspace state, pending approval and any evidence already produced. Then ask which of those live in the workflow engine and which must be restored by the execution environment. A durable workflow alone does not back up a checkout.
