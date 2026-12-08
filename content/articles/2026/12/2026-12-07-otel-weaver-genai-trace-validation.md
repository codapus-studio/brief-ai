---
title: "OpenTelemetry Weaver checks the traces agents actually emit"
date: "2026-12-07"
importance: B
editorialType: Engineering
topic: AI
summary: "Alibaba Cloud engineers show a workflow in which agents draft instrumentation and run an instrumented example in Kubernetes. OpenTelemetry Weaver then checks the live telemetry against a semantic-convention registry, catching issues such as missing attributes and wrong types. That can catch problems a source diff or a passing unit test would miss. Schema compliance is not proof that the spans show where a real incident started, so the authors keep engineer review."
seoDescription: "An Alibaba Cloud engineering write-up shows how OpenTelemetry Weaver validates live GenAI traces from a Kubernetes test."
evidence: "Engineering reading · Originally published 12 November 2026; first-hand implementation report."
source:
  title: "OpenTelemetry: Huxing Zhang and Ziming Liu on instrumentation and Weaver"
  url: "https://opentelemetry.io/blog/2026/agent-harness-genai-instrumentation/"
---

## Give the workflow one objective gate

The team sends emitted OTLP telemetry to Weaver's live checker. The checker compares fields with the selected registry and can fail a run on a violation. This makes the output of the running code, rather than a model's description of it, the input to the check.

## Add a semantic test of your own

Run one successful tool call and one forced timeout. Beyond validating attribute names, confirm the trace makes it possible to tell which operation failed and that sensitive payloads are absent. A well-typed span can still tell the wrong story.
