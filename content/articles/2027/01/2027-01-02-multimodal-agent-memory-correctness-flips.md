---
title: "Agent memory evaluations can hide answers that get worse"
date: "2027-01-02"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "A Hunan University study evaluates multimodal memory systems by holding the conversation history fixed and changing what evidence reaches the model. In one 8B-model comparison, adding images improved average accuracy by just 0.6 percentage points, yet correctness changed on 20.8% of questions. A strategy that requested images only after a text-only answer abstained improved results on a separate held-out set. The experiments use fixed trajectories and academic benchmarks; they do not establish the same benefit in live autonomous workflows."
evidence: "31 December 2026 preprint by Congwen Liang, Quan Zhou, Yaoyu Jiang and Zijun Long; paired interventions across 11 systems, three open vision-language models and four benchmarks."
source:
  title: "What Aggregate Accuracy Hides in Multimodal Agent Memory"
  url: "https://arxiv.org/abs/2612.50504"
support:
  - title: "Full paper: retrieval controls, answer-change analysis and evaluation limitations"
    url: "https://arxiv.org/html/2612.50504v1"
---

## Look at paired answers

The average can hide two opposing effects: visual evidence can restore details that text omitted, but additional images can also make text-answerable questions harder. On the primary WorldMemArena comparison, the 0.6-point mean increase was not statistically significant and more than a fifth of answers changed correctness. Most of those changes offset one another within subtasks.

On 2,987 queries from 56 held-out histories, the abstention-based approach requested images for 21.2% of queries. It scored 2.8 points above text-only and 1.7 above always-image retrieval, using 68% of the latter's read tokens. This is a benchmark-specific result; the same gate is less directly applicable to forced-choice questions.

## Research deep dive

Do not evaluate a memory upgrade only with aggregate accuracy. For each fixed question and reference answer, count cases both correct, both wrong, corrected by the change and broken by it. Separate text-answerable questions from those requiring visual evidence. Then supply the correct history directly to the model to check whether the remaining error lies in reasoning rather than retrieval. A more sophisticated memory layer cannot fix every reasoning limitation.
