---
title: "Thinking Machines releases Inkling 2 Mini’s base weights"
date: "2026-12-13"
importance: B
editorialType: News
topic: AI
summary: "Thinking Machines released the Apache 2.0 weights for Inkling 2 Mini Base on 11 December. Unlike the separately released instruction-tuned checkpoint, the base model is a starting point for teams that want to train and evaluate their own behavior. The practical choice is which checkpoint to deploy for a given workload, not just which one can be loaded by the serving stack. Results for the instruction-tuned version do not automatically carry over to the base model."
seoDescription: "Thinking Machines releases Inkling 2 Mini’s base weights. AI Brief explains the engineering implications and limits."
evidence: "Official model card, 11 December; downloadable weights, not a new independent benchmark."
source:
  title: "Thinking Machines Lab · Inkling 2 Mini Base model card"
  url: "https://huggingface.co/thinkingmachines/Inkling-2-Mini-Base"
---

The two checkpoints serve different purposes. A team tuning its own model can start from the newly released base, while a team that needs a conversational baseline can evaluate the already released instruction-tuned checkpoint. The base release is not a new evaluation of the chat model.

## What to verify

Pin the exact checkpoint revision and runtime before comparing variants. Use the same representative tasks and report instruction following, output-format compliance and latency separately. A clean server startup verifies model loading, not that an application can rely on its responses.
