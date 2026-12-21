---
title: "A tool can return plausible text and still leave an agent without evidence"
date: "2026-12-18"
importance: C
editorialType: Research
topic: "AI"
summary: "A search can look successful and still leave out the one record the agent needs. In Adnan Malkani's preprint, the tested configurations still gave an answer in 33.9% of runs where normal-looking search results omitted the reference evidence. Of those answers, 78% were wrong by the study's main grading rule. That's one benchmark, but it's a good reason to test for missing evidence separately from obvious tool errors."
seoDescription: "A controlled preprint compares visible search errors with plausible results that omit the evidence needed to answer."
evidence: "Preprint submitted 16 December: 7,199 episodes across six search conditions, 150 HotpotQA questions and eight configurations."
source:
  title: "Adnan Malkani: Silent Failures in Tool-Using LLM Agents"
  url: "https://arxiv.org/abs/2612.26750"
---

## Research deep dive

An explicit error and an apparently successful search response are different failure modes. A success code tells you the call completed, not that it found the document required to support a conclusion. The paper also reports that a string-based support check accepted some wrong answers because distractor text contained the answer string.

## What to try

Hold a question fixed and compare complete evidence, an empty result, and a plausible response missing only the decisive record. Grade warranted abstention separately from answer correctness. A no-answer decision should be grounded in evidence coverage, not just error handling.
