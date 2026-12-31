---
title: "Treat a model retirement like a Kubernetes version upgrade"
date: "2026-12-31"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "AWS engineers explain how to plan for model retirement on Bedrock. Lifecycle dates can differ by region, and some newer models have a Legacy notice period of only 45 days. Track those dates through APIs, qualify fallback models beforehand and test replacements before deployment. This is operational guidance, not a new Bedrock feature."
evidence: "28 December 2026 AWS technical guidance by Vishal Karlupia, Julio Cesar Chaves Fernandez, Justin Marks, Ritika Mittal and Kris Schultz; illustrative enterprise scenario, not a measured migration case study."
source:
  title: "Design for fast-changing models: Managing foundation model end-of-life on Amazon Bedrock"
  url: "https://aws.amazon.com/blogs/machine-learning/design-for-fast-changing-models-managing-foundation-model-end-of-life-on-amazon-bedrock/"
support:
  - title: "Bedrock GetFoundationModel API"
    url: "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_GetFoundationModel.html"
  - title: "Practical guide: evaluating agents"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## Engineering reading

A model identifier is a versioned dependency, like a database engine or a Kubernetes release. It can stop working when the provider removes it. AWS distinguishes Active, Legacy and End-of-Life model states, and the transition dates can vary by region.

The authors recommend keeping a per-region inventory, alerting on changes to lifecycle metadata and selecting an alternative before retirement is imminent. They also recommend validating the fallback again as newer models become available.

## Model switches need evidence

Changing a model may affect structured outputs, prompts, tool calls, safety controls, token consumption and latency. Make the model selection configurable, but do not assume configuration alone makes the replacement safe.

A practical starting point is a small table of workload owner, region, deployed model, approved fallback, retirement date and last evaluation result. Run a fixed representative evaluation set through the replacement and compare successful task cost alongside latency and quality. Keep regional data-handling constraints explicit: availability somewhere else does not automatically make it an approved fallback.
