---
title: "AWS researchers evaluate incident-diagnosis agents at three levels"
date: "2026-12-27"
importance: "A"
editorialType: "Research"
topic: "AI"
summary: "Two AWS researchers describe how they evaluate a production infrastructure diagnosis workflow with about 70 agents. They compare recommendations with incident resolutions, try to locate the step where a diagnosis went wrong, and screen proposed actions for unsafe reasoning. In one test, the same model and rules gave F1 scores of 0.760 and 0.550 simply by repeating the fact extraction. A fixed classifier was more repeatable, but its results on a constructed dataset do not yet establish its effectiveness on real traffic. The paper is a useful reminder that an evaluation system needs its own reliability tests."
evidence: "22 December 2026 arXiv preprint by Ahmed Elmokashfi and Stefano Costanzo (AWS); observational production evaluation plus separate constructed trajectory evaluation and shadow-mode classifier."
source:
  title: "Ahmed Elmokashfi and Stefano Costanzo: Where Does the Error Live? A Three-Level Framework for Evaluating Multi-Agent Workflows in Production"
  url: "https://arxiv.org/abs/2612.38007"
support:
  - title: "Full paper and scoring tables"
    url: "https://arxiv.org/html/2612.38007v1"
  - title: "AI Brief: evaluating AI agents"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## Measure the diagnosis, then investigate the failure

The authors use completed incident records to score recommendations generated earlier. Their first level tracks quality over time; the second has an evaluator reconstruct the cause independently before inspecting the agent's recommendation. On 254 attributed executions, the two evaluator configurations agreed on the exact originating step only 24% of the time. Incident records are useful operational evidence, but the humans writing them might already have seen the agent's recommendation.

## The verifier also needs evaluation

The third level checks a planned action against safety rules. Fact extraction from the same 712 trajectories gave F1 scores of 0.760 and 0.550 on two runs. A classifier using text embeddings and structural features scored 0.853 in five-fold cross-validation on a separate constructed dataset. The authors warn that dataset style is strongly predictive of its labels, and the classifier is in shadow mode. It is not a proven prevention mechanism.

## Research deep dive

Imagine an incident agent that sees a failed checkout and recommends restarting a service. Test the final diagnosis separately from whether the agent inspected the right dependency and whether a restart is justified. Use an independently collected resolution where possible. Repeat the evaluation with the same input to measure evaluator disagreement, then give ambiguous cases to a human. A deterministic decision on incorrectly extracted facts is still incorrect; use verified system state for authorization and mandatory action preconditions.
