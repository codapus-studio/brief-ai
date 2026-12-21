---
title: "Tinker Serving brings finished LoRA checkpoints to a managed API"
date: "2026-12-11"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "Thinking Machines opened a public beta for serving eligible fine-tuned Tinker models on dedicated managed capacity. You choose the base model and exact sampler checkpoint for a deployment. An active training checkpoint is tested through a different interface, so a passing training-side test doesn’t tell you how the deployed model behaves. The stated 99.9% uptime target isn’t a measurement or a guarantee."
seoDescription: "Tinker Serving opens a public beta for managing inference from eligible completed LoRA checkpoints, with a separate testing path during training."
evidence: "Vendor release and serving documentation"
source:
  title: "Thinking Machines Lab: Tinker Serving public beta"
  url: "https://thinkingmachines.ai/news/tinker-serving/"
support:
  - title: "Tinker Serving quickstart"
    url: "https://tinker-docs.thinkingmachines.ai/tinker/serving/quickstart/"
  - title: "Testing checkpoints from ongoing training"
    url: "https://tinker-docs.thinkingmachines.ai/tinker/howto/test_checkpoints/"
---

## What changed

The 9 December announcement adds a managed serving option for a limited set of base models and their compatible LoRA adapters. The serving API takes the path to the exact sampler weights from a finished training session. The beta has default concurrency limits.

## Verify the handoff

For a release, record the base model, sampler checkpoint and test-set revision. Run a small suite through the destination serving interface, including one streaming request and one expected failure. That tests the actual handoff; the training evaluation alone does not establish serving compatibility, latency or availability.
