---
title: "Mini-Frontier-Lab grades AI agents on training results, not just code"
date: "2026-12-09"
importance: B
editorialType: Research
topic: AI
summary: "Mini-Frontier-Lab gives agents 29 language-model research tasks and a separate exercise that chains training stages together. The best of eight tested models reached the authors’ target on just 3.4% of first attempts. A script that runs isn’t enough: the submitted training result must meet a strong reference. The score depends on the benchmark’s tasks, budgets and reference points, not on how often agents can do AI research in general."
seoDescription: "Mini-Frontier-Lab scores AI agents on 29 language-model training tasks and distinguishes valid submissions from meeting a strong reference."
evidence: "December 2026 benchmark paper; results depend on its budgets and task design."
source:
  title: "Mini-Frontier-Lab benchmark paper"
  url: "https://mini-frontier-lab.ai/paper/mini-frontier-lab.pdf"
support:
  - title: "Mini-Frontier-Lab project"
    url: "https://mini-frontier-lab.ai/"
---

## A grader for the thing you actually want

A patch that builds is not necessarily a change that improves a model. The paper compares submissions with task-specific references, then also chains training stages so a later stage inherits earlier decisions. This makes the benchmark ask a harder question than whether a training script ran once.

## Research reading: borrow the scoring design

Take a tiny training exercise and record three results separately: the job ran, a fresh process could resume its checkpoint, and a held-out metric improved under the same budget. An agent that only makes the code run should not get credit for all three. This exercise is much smaller than the paper and does not reproduce its scores.
