---
title: "Grab grades its analytics agent against analyst-written answer contracts"
date: "2026-12-12"
importance: B
editorialType: Engineering
topic: AI
summary: "Grab has analysts define expected answers and the data sources that should support them, then routes failed evaluations to the people who own each metric. In a small comparison using the same model and 12 questions, a change reduced median token use by 28% without changing the number of cases passed. That is a useful controlled check, not a measure of how reliably the agent handles all analytics questions."
seoDescription: "Grab pares analytics-agent token use in a small fixed replay. Learn how to build evaluation cases with expected answers and sources."
evidence: "First-hand engineering case study, 9 December; one run per version on the 12-case comparison."
source:
  title: "Part 1: Grading an analytics agent like an exam"
  url: "https://engineering.grab.com/part-1-grading-an-analytics-agent"
---

A correct-looking number can come from the wrong table or an incompatible definition. Grab makes the reference evidence part of the evaluation instead of checking only the final text. Its small paired replay isolates a change more cleanly than the larger score trend in the post, where the model and the exam both changed.

## Engineering reading

Start with a handful of questions from an actual workflow. For each one, record the expected answer, where it should come from, and what the agent should do if the source is missing. Run both versions against the same cases and model. Keep correctness, source choice and token use as separate results so a cheaper wrong answer cannot look like progress.
