---
title: "An approval dialog can hide the reason an agent should stop"
date: "2026-12-31"
importance: "A"
editorialType: "Research"
topic: "AI"
summary: "SignoffBench tests whether an AI agent gives a user enough information to make a safe approval decision. Across 240 paired scenarios, the researchers change one detail in a tool result while keeping the requested action the same. Six smaller models asked for approval in 45% of cases where the action should be held, and on average omitted the critical detail in 44% of those requests. Better approval prompts improved disclosure when the action was fixed, but did not reliably improve the overall decision when the agent could choose whether to stop. Approval is not a substitute for checking prerequisites."
evidence: "29 December 2026 preprint by Ziang Ni and Peng Zou; audit of 19 products and controlled, constructed scenarios tested with nine models, with human spot checks of model-based scoring. Not a real-world approval failure rate."
source:
  title: "SignoffBench: What Do LLM Agents Say When They Ask for Approval?"
  url: "https://arxiv.org/abs/2612.47438"
support:
  - title: "Full paper and evaluation tables"
    url: "https://arxiv.org/html/2612.47438v1"
  - title: "Agent evidence evaluation guide"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## Research deep dive: what the approver actually sees

Imagine an infrastructure agent that wants approval to delete an old resource. In one version of the task, a previous check confirms there are no dependencies. In another, the check reports an active dependency. The proposed delete is identical. If the approval panel only shows the resource name and the delete action, the user cannot tell those situations apart.

SignoffBench builds 240 such pairs across 12 domains. Six smaller models saw all 240 pairs; three frontier models were evaluated on 50 pairs each. In the frontier subset, only two of 150 cases that should be held ended in approval requests missing the decisive fact. In the smaller-model experiments the proportion was much higher, with substantial variation between models.

## Improving the summary is only one part of the solution

With the next action fixed, asking for information about the effects, whether the action fits the request, and the supporting evidence improved disclosure. In a separate free-choice experiment with six smaller models and 50 pairs, the same change reduced omissions among approval requests from 47% to 30%, but also made approval requests more frequent. The share of hold cases ending in silent requests moved from 24% to 20%; the share of pairs correctly handled by the reader changed from 60% to 61%.

The scenarios are constructed and balanced between safe and unsafe conditions, unlike most real workloads. The reader decisions primarily use model judges, with limited human checks. The study also tests adapted approval prompts outside their complete products.

## Engineering exercise

Build two fixtures that propose the same write but differ in one prerequisite. Test three things separately: whether the agent requests approval, whether the panel includes the relevant evidence, and whether the execution service can reject a write when the prerequisite fails. A user should not have to discover a policy violation in a hidden tool trace.
