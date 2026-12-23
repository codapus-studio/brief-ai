---
title: "OpenAI enforces research safety cases at the inference layer"
date: "2026-12-23"
importance: "A"
editorialType: "News"
topic: "AI"
summary: "OpenAI says every research job that uses AI inference now needs an approved safety case before it can run. Its Control Room associates a workload with an ID and checks authorisation at the inference engine, rather than asking the running agent to stop itself. The company reports a maximum of 35 seconds from a stop instruction to the end of model output, because authorisation is cached for scale. This is a useful design pattern for agent platforms, but stopping future inference does not undo actions a workload has already taken."
evidence: "22 December 2026 first-party policy update and engineering description of deployed research infrastructure."
source:
  title: "OpenAI: An update on OpenAI’s approach to safety cases"
  url: "https://openai.com/index/openai-safety-cases-update/"
support:
  - title: "OpenAI: Control Room architecture"
    url: "https://openai.com/index/control-room/"
  - title: "Redacted Internal Model 2 reinforcement learning safety case"
    url: "https://cdn.openai.com/pdf/b3c67671-2ae4-4106-bb8d-2ede5fc5b389/im2-reinforcement-learning-safety-case.pdf"
---

## What changes in practice

The safety case describes the evidence and assumptions that justify a workload. A new activity outside its approved scope needs another review. The published process considers alignment, containment and monitoring.

## Engineering reading

The separation of the job and the component that authorises inference is important. A stopped job can still exist as a process, while the serving layer refuses its requests. OpenAI also describes a fail-closed design for outages of its control service.

For an agent platform, test the same idea with both a normal cancellation and an unavailable authorisation service. Measure how long a cached decision can remain valid. Separately control tool permissions and external side effects; cancelling a model request is not a rollback.

The 35-second figure describes OpenAI's own research infrastructure, not an independently measured guarantee for other systems.
