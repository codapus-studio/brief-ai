---
title: "An adapter can be trained for the harness it will actually use"
date: "2026-11-20"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "Hugging Face kept the base model fixed and used reinforcement learning to adapt it to a particular agent harness. The tested combinations completed more tasks and used fewer tokens, but a change in tools or the mix of repositories could change the result. Hold out entire repositories rather than just a few extra prompts. Then compare the adapter against the same base model again whenever the harness changes."
seoDescription: "The Hugging Face team freezes a model and uses reinforcement learning to adapt it to a particular harness and task distribution."
evidence: "Archive reading · Open training recipe and benchmark experiments."
source:
  title: "Hugging Face: Introducing harness adapters"
  url: "https://huggingface.co/blog/harness-adapters-at-scale"
---

## Engineering takeaway

Hold out entire repositories, not just individual prompts, when evaluating a harness-specific adapter. After any tool or prompt change, repeat the comparison against the same base model.
