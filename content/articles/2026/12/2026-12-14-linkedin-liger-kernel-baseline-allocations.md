---
title: "LinkedIn’s kernel rewrite exposed work the existing code did not need"
date: "2026-12-14"
importance: C
editorialType: Engineering
topic: AI
summary: "LinkedIn’s Liger-Kernel team used a second kernel language to examine parts of its Triton implementation and identified avoidable tensor allocations. The useful lesson is how to attribute the improvement: the team also removed avoidable work in the existing Triton path, so the gain is not evidence that changing languages alone made training faster. Re-profile the simpler baseline before deciding whether to maintain a rewrite."
seoDescription: "LinkedIn’s Liger-Kernel team used a second kernel language to examine parts of its Triton implementation and identified avoidable tensor allocations."
evidence: "Dated engineering reading, 1 December; first-hand implementation account."
source:
  title: "LinkedIn Engineering · Liger-Kernel: Towards a multi-DSL kernel library"
  url: "https://www.linkedin.com/blog/engineering/infrastructure/liger-kernel-towards-a-multi-dsl-kernel-library"
---

A rewrite can change the language and the amount of work at the same time. To isolate the cause, compare the original kernel, the original with unnecessary allocations removed, and the alternative implementation on identical inputs.

## Engineering reading

Alongside runtime, record peak device memory and intermediate allocations. A simpler implementation that reaches the same result can be easier to ship and maintain, even if a rewrite was how the team discovered the issue.
