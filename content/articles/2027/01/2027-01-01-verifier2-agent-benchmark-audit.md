---
title: "An audit of agent benchmarks finds that the grader can be the problem"
date: "2027-01-01"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "Verifier2 is an agent that reviews benchmark tasks, reference solutions and tests for grading problems. It recovered 392 of 558 previously documented flaws in its test set and found potential problems across 15 commonly reported benchmarks. The model-based judge also rejected many of the auditor’s findings, and the authors caution that an upheld issue is not necessarily a confirmed defect. The practical lesson is to test the grader itself before trusting a model leaderboard or an automated evaluation gate."
evidence: "31 December 2026 preprint by Dingjie Song and colleagues at Gradient Network and Lehigh University; known-flaw calibration, model-based audit and selected reproductions/re-grading, not exhaustive human adjudication."
source:
  title: "Verifying the Verifiers: A Calibrated Audit of 15 Agent Benchmarks"
  url: "https://arxiv.org/abs/2612.50941"
support:
  - title: "Full paper and calibration methods"
    url: "https://arxiv.org/html/2612.50941v1"
  - title: "Agent evaluation guide"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## Test the evaluation before testing the model

A benchmark can incorrectly reject a valid solution or accept a solution that does not do the required work. Verifier2 inspects the grader and task evidence, then another model reviews the proposed findings.

It finds 70% of known flaws over 457 test tasks. On a smaller separate held-out benchmark it finds 19 of 30. The same-model one-sentence audit prompt recovered about 51% in the common comparison. However, the reviewer rejected 40% of Verifier2's findings overall; tasks without a known flaw are not necessarily clean, so this is not a measured false-positive rate.

## Do not turn flags into a new leaderboard

Across eight leaderboards, changing outcomes based on the judged issues moved estimated average scores by between −5.0 and +9.7 percentage points. Those hypothetical changes assume the findings are correct. Actual re-grading on three benchmarks changed 0.7–4.4% of outcomes but did not confirm the estimated shifts. Removing flagged tasks also changed rankings no more than randomly removing the same number in the main analysis.

## A practical evaluation exercise

Give your evaluator three implementations: a clearly correct result, a different valid result and an implementation that passes the visible checks without doing the required work. The expected judgement should be established independently of the model. Reproduce suspected grading defects before changing the evaluation or the ranking.
