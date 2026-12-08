---
title: "When agent context compaction drops the task the grader still checks"
date: "2026-12-07"
importance: B
editorialType: Research
topic: AI
summary: "An audit of Agents’ Last Exam found that the runner could summarize a conversation and lose the original task specification, even though the grader still checked the original deliverables. The authors restored that specification and made other repairs. Qwen3.8-27B improved by 8.4 percentage points to 67.4% on the evaluated Linux tasks. That is the effect of the repair bundle, not a measurement of compaction alone or a general model ranking."
seoDescription: "An Agents’ Last Exam audit found that context compaction could drop requirements the grader still enforced."
evidence: "Research preprint · Submitted 2 December 2026; paired runs on a 71-task Linux subset."
source:
  title: "Hull et al.: The Agent Amendments"
  url: "https://arxiv.org/abs/2612.04609"
---

## Check the input before blaming the model

Force summarization during a fixture with one testable deliverable, such as citing a valid evidence ID. Compare the actual model input on both sides of the event. If the requirement disappeared, record a harness failure. If it stayed and the answer still cites a nonexistent ID, record an output failure. These are different bugs and should have separate counts.

## Read the score in context

The investigation started from one model's failed runs. Some runs used different GPUs, and grader repairs sometimes required a judgment about equivalent answers. The authors disclose AI assistance for some figure concepts and an initial chart structure; the checks and claims here come from the paper's methods and results.
