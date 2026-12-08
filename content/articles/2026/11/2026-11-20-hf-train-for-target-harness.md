---
title: "An adapter can be trained for the harness it will actually use"
date: "2026-11-20"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "The Hugging Face team freezes a model and uses reinforcement learning to adapt it to a particular harness and task distribution. Its examples report higher success and lower token use in the tested pairings. That makes harness compatibility something teams can measure and train for rather than assume. Improvements on those benchmarks do not say how the same adapter will perform when the user’s toolset, repository mix or harness changes."
seoDescription: "The Hugging Face team freezes a model and uses reinforcement learning to adapt it to a particular harness and task distribution."
evidence: "Archive reading · Open training recipe and benchmark experiments."
source:
  title: "Hugging Face: Introducing harness adapters"
  url: "https://huggingface.co/blog/harness-adapters-at-scale"
---

## Engineering takeaway

Hold out entire repositories, not just individual prompts, when evaluating a harness-specific adapter. After any tool or prompt change, repeat the comparison against the same base model.
