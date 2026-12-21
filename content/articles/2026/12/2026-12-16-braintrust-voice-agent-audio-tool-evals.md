---
title: "Voice-agent evals need audio and backend evidence"
date: "2026-12-16"
importance: C
editorialType: News
topic: AI
summary: "Braintrust's public preview puts a voice call's audio, transcript and tool activity together and can run tests with simulated callers. Read the transcript alone and you might miss who interrupted or how long the caller waited. The other check is whether the booking the agent read out actually exists. The preview gives you ways to investigate both; the announcement doesn't establish how realistic the simulator is."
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
