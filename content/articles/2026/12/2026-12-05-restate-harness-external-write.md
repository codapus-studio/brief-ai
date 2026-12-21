---
title: "Restate’s durable agent harness: replay and external writes"
date: "2026-12-05"
importance: A
editorialType: Engineering
topic: AI
summary: "With Restate's harness, a restarted agent can pick up results it already recorded and wait for an approval without holding a worker. The tricky case is an external write that went through but never returned a receipt. The local journal can't tell you whether it committed, so I'd test whether a stable operation ID lets the caller recover the result without making a second change. Restate's benchmark was close to Pi and didn't test this failure."
seoDescription: "Restate journals agent steps for replay. See why an external write still needs a stable operation ID when its acknowledgement is lost."
evidence: "Engineering reading · 3 December launch; vendor benchmark with overlapping uncertainty intervals."
source:
  title: "Restate: An adaptable durable harness for reactive agents"
  url: "https://restate.dev/blog/restate-harness"
support:
  - title: "Restate SDK: stopping work when an attempt ends"
    url: "https://docs.restate.dev/develop/ts/durable-steps#stopping-work-when-an-attempt-ends"
---

## The failure to test

In a mock tool, record a write in a separate ledger, then deliberately drop the first response. Retry with the same operation ID. The test passes if the receiver records one logical change and the caller can recover its receipt. A retry that returns success is not evidence that the effect happened only once.

## What the benchmark measures

Restate reported 75.5% task completion versus 75.1% for Pi on its same-model Terminal-Bench 2.1 comparison. Those results do not measure write duplication, recovery under crashes, or performance for your workload.
