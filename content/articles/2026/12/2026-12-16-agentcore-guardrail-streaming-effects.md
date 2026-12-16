---
title: "AgentCore adds distinct controls for buffering and interrupting responses"
date: "2026-12-16"
importance: B
editorialType: News
topic: AI
summary: "AWS added four guardrail effects to AgentCore Policy, including redaction, withholding complete responses, and interrupting a stream. The operational distinction is whether the response is checked before any part is released or stopped after streaming has begun. These options apply at supported model and tool boundaries; they are not a guarantee that every sensitive value is detected or that already delivered content can be recalled."
seoDescription: "AWS added four guardrail effects to AgentCore Policy, including redaction, withholding complete responses, and interrupting a stream."
evidence: "AWS’s launch post describes the supported policy effects and deployment examples, not detection performance."
source:
  title: "AWS Machine Learning Blog: new AgentCore Policy guardrail effects"
  url: "https://aws.amazon.com/blogs/machine-learning/introducing-support-for-new-effects-with-amazon-bedrock-guardrails-in-amazon-bedrock-agentcore-policy-authoring/"
---

## What the source shows

Suppression buffers the complete output before release. Interrupting a stream is a different control: content sent before an interruption has already reached the client. Where the requirement is no bytes before inspection, choose an appropriate non-streaming control and measure the latency trade-off.

## What to check

Test with synthetic data at the client boundary. Log whether the client saw a prefix, a complete response or no content, rather than counting a policy-hit log as proof of what was delivered.
