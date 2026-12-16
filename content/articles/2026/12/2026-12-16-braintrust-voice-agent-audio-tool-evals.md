---
title: "Voice-agent evals need audio and backend evidence"
date: "2026-12-16"
importance: C
editorialType: News
topic: AI
summary: "Braintrust opened a public preview that puts call audio, transcripts and tool calls in a single trace and supports tests with simulated callers. A transcript can conceal a long silence or interruption, and a spoken booking confirmation does not prove a record was created. Those are separable checks even if you use another evaluation tool."
seoDescription: "Braintrust opened a public preview that puts call audio, transcripts and tool calls in a single trace and supports tests with simulated callers."
evidence: "Braintrust’s announcement describes preview features and examples; it does not validate simulator fidelity or show measured quality gains."
source:
  title: "Braintrust: Evaluating voice agents"
  url: "https://www.braintrust.dev/blog/evaluating-voice-agents"
---

## What the source shows

Evaluate what the caller heard separately from what the service did. The recording can show timing and overlap; tool and backend records can establish whether the promised action happened. Use simulation for repeatable release tests, but retain a privacy-reviewed sample of real failure modes when judging realism.

## What to check

Write two tests for one booking flow: an interruption during speech and an apparently successful confirmation where the backend record is absent. Score timing and outcome separately.
