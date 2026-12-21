---
title: "Thinking Machines releases Inkling 2 Mini’s base weights"
date: "2026-12-13"
importance: B
editorialType: News
topic: AI
summary: "Thinking Machines published the Inkling 2 Mini Base weights on 11 December under Apache 2.0. The base checkpoint is for teams that want to train and test their own behaviour; it isn’t the separately released instruction-tuned version. Check which checkpoint your deployment actually loads, then test it on the tasks you expect it to do. Results for the instruction-tuned version don’t automatically apply to the base model."
seoDescription: "Thinking Machines releases Inkling 2 Mini’s base weights. AI Brief explains the engineering implications and limits."
evidence: "Official model card, 11 December; downloadable weights, not a new independent benchmark."
source:
  title: "Thinking Machines Lab · Inkling 2 Mini Base model card"
  url: "https://huggingface.co/thinkingmachines/Inkling-2-Mini-Base"
---

The two checkpoints serve different purposes. A team tuning its own model can start from the newly released base, while a team that needs a conversational baseline can evaluate the already released instruction-tuned checkpoint. The base release is not a new evaluation of the chat model.

## What to verify

Pin the exact checkpoint revision and runtime before comparing variants. Use the same representative tasks and report instruction following, output-format compliance and latency separately. A clean server startup verifies model loading, not that an application can rely on its responses.
