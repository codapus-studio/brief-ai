---
title: "Amazon runs typed agent workflows across streaming, durable and batch runtimes"
date: "2026-12-15"
importance: B
editorialType: Research
topic: AI
summary: "Amazon tried running the same typed agent workflow in three places: locally for streaming, on AWS SWF for background jobs that need to survive interruptions, and on Apache Flink for batch work. The workflow describes what each step takes in and returns; the runtime decides how to execute it. Across five patterns, no runtime consistently gave better answers. That tells us little about response times, recovery after a failure, or whether a retry repeats an action."
seoDescription: "Amazon runs typed agent workflows across streaming, durable and batch runtimes. See the engineering implications and limits."
evidence: "Dated conference research reading; the authors evaluated five workflow patterns in their own system."
source:
  title: "Amazon Science · Substrate-portable execution for production LLM workflows"
  url: "https://www.amazon.science/publications/substrate-portable-execution-for-production-llm-workflows"
---

A streamed front-end response and an offline dataset evaluation may use the same decisions but need different execution guarantees. Amazon keeps the connections between workflow steps typed and delegates execution to a runtime-specific adapter.

## Research deep dive

Take one graph with a retrieval step and a model step. Define what each consumes and emits. For each binding, test timeout, cancellation and repeated work separately from output quality. Equal answer scores cannot show that the same call will or will not happen twice after a restart.
