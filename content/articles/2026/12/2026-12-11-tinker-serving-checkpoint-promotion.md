---
title: "Tinker Serving brings finished LoRA checkpoints to a managed API"
date: "2026-12-11"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "Thinking Machines opened a public beta for serving eligible fine-tuned Tinker models on dedicated managed capacity. A deployment identifies the base model and the exact sampler checkpoint, and a checkpoint from an active training session is tested through a separate interface. That boundary gives platform teams a useful release pattern: test the artifact where it will actually serve, rather than treating a passing training-side test as production readiness. The published 99.9% uptime target is not a measurement or guarantee."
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
