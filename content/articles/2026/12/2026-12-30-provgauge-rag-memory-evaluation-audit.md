---
title: "A RAG memory comparison changes when ingestion tokens count"
date: "2026-12-30"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "Jason McInerney proposes ProvGauge, an audit for retrieval and agent-memory evaluations. On 400 LoCoMo questions, Mem0 led flat retrieval by 14–16 percentage points when the systems were given equal evidence budgets. When the comparison included tokens used to construct the memory, flat retrieval led by 6–7 points instead. The research also checks questions without documents and grades saved answers with multiple judges. It is an illustration of how evaluation choices can change a result, not proof that flat retrieval is always better."
evidence: "27 December 2026 preprint; controlled calibration with planted effects and an empirical Mem0 audit on LoCoMo using paired analysis and judge comparisons."
source:
  title: "Jason McInerney: Auditing RAG and Agent-Memory Evaluations with Measured Error Rates"
  url: "https://arxiv.org/abs/2612.43880"
support:
  - title: "Full paper: calibration and the Mem0 audit"
    url: "https://arxiv.org/html/2612.43880v1"
---

## Three questions before trusting an evaluation

First, can the model answer without retrieving anything? If so, accuracy with retrieval does not necessarily establish that the retrieval worked. Second, do the answer key and the judge reliably agree with an expert? Third, were the baselines given a comparable budget, including the work done before a query arrives?

The proposed audit separately measures these problems. Its calibration experiments insert known differences into the comparisons so that the author can estimate detection and false-positive rates. For a ten-point planted gain and 200 questions, the tool detected the gain in 97–100% of the reported calibration conditions. Those results depend on that experimental setup. An auditor flagged all 30 deliberately corrupted keys but a substantial fraction of its flags on ordinary keys were not confirmed by review.

## The memory result

The paper compared retrieval baselines at three different budget levels: evidence alone, query-time work, and amortized ingestion work. The direction of the Mem0 comparison reversed at the last level. Removing questions that two audits identified as defective still left flat retrieval ahead by 5.2 points, but the result was no longer statistically significant under majority grades.

## Research reading

Keep a no-document control, compare identical questions in both systems and record every model call used to construct and query memory. Do not equate equal evidence tokens with equal overall tokens, or equal tokens with equal monetary cost. For a frequently reused memory, the amortized ingestion cost will depend on how often it is used.
