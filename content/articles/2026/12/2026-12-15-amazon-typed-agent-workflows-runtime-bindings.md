---
title: "Amazon runs typed agent workflows across streaming, durable and batch runtimes"
date: "2026-12-15"
importance: B
editorialType: Research
topic: AI
summary: "Amazon researchers describe a typed dataflow graph for agent workflows that can run locally for streaming, on AWS SWF for durable background jobs, or on Apache Flink for batch processing. The graph describes the work; each runtime binding chooses how to execute inference. Across five tested orchestration patterns the authors found no systematic output-quality preference among bindings. That does not establish equivalent timing, failure recovery or side effects across runtimes."
seoDescription: "Amazon runs typed agent workflows across streaming, durable and batch runtimes. See the engineering implications and limits."
evidence: "Dated conference research reading; the authors evaluated five workflow patterns in their own system."
source:
  title: "Amazon Science · Substrate-portable execution for production LLM workflows"
  url: "https://www.amazon.science/publications/substrate-portable-execution-for-production-llm-workflows"
---

A streamed front-end response and an offline dataset evaluation may use the same decisions but need different execution guarantees. Amazon keeps the connections between workflow steps typed and delegates execution to a runtime-specific adapter.

## Research deep dive

Take one graph with a retrieval step and a model step. Define what each consumes and emits. For each binding, test timeout, cancellation and repeated work separately from output quality. Equal answer scores cannot show that the same call will or will not happen twice after a restart.
