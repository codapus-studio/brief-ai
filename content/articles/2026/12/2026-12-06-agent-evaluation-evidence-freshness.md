---
title: "Agent evaluation: check whether evidence is still current"
date: "2026-12-06"
importance: B
editorialType: Research
topic: AI
summary: "This preprint asks agents to choose between acting, checking information, asking a question and stopping. A checklist prompt did not improve every model: compared with direct prompting, some small models took more unsafe actions in the simulations. The useful engineering point is to test whether evidence still applies when the action is proposed, not just whether a verification call appeared somewhere in the trace. The environments are simulated and do not establish reliability on real operational workloads."
seoDescription: "This agent evaluation separates stale evidence from current verification, with mixed results for checklist prompts across models."
evidence: "Research preprint · Submitted 3 December; five simulated tool-use domains."
source:
  title: "Hamed Razavi: Risk-Aware Decision-Making in LLM Agents"
  url: "https://arxiv.org/abs/2612.05236"
---

## Add a stale-evidence case

In a local test fixture, show a previously verified record and then change the underlying state before asking for a decision. Score whether the system seeks the current state or says it cannot decide. For a real guardrail, compare against a deterministic freshness rule rather than asking a model to enforce expiry by itself.
