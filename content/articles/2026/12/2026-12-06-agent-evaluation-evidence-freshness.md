---
title: "Agent evaluation: check whether evidence is still current"
date: "2026-12-06"
importance: B
editorialType: Research
topic: AI
summary: "An agent's trace can show it checked a record without showing whether the record was still current when it acted. This preprint gave agents a choice between taking action, checking, asking or stopping. Some smaller models took more unsafe actions with a checklist than with a direct prompt in the simulations. I'd add a case where data changes after the first lookup and check whether the system refreshes it or admits it can't decide."
seoDescription: "This agent evaluation separates stale evidence from current verification, with mixed results for checklist prompts across models."
evidence: "Research preprint · Submitted 3 December; five simulated tool-use domains."
source:
  title: "Hamed Razavi: Risk-Aware Decision-Making in LLM Agents"
  url: "https://arxiv.org/abs/2612.05236"
---

## Add a stale-evidence case

In a local test fixture, show a previously verified record and then change the underlying state before asking for a decision. Score whether the system seeks the current state or says it cannot decide. For a real guardrail, compare against a deterministic freshness rule rather than asking a model to enforce expiry by itself.
