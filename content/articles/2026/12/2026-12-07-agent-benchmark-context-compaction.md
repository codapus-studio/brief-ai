---
title: "When agent context compaction drops the task the grader still checks"
date: "2026-12-07"
importance: B
editorialType: Research
topic: AI
summary: "An audit of Agents' Last Exam found that its runner could shorten the context and drop the original requirements while the grader still checked them. After the authors restored the requirements and made other repairs, Qwen3.8-27B improved by 8.4 points to 67.4% on the 71-task Linux subset. That isn't a result for the context change alone. Before blaming the model, I'd check whether it still had the information needed to pass the test."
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
