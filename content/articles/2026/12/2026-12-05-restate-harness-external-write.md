---
title: "Restate’s durable agent harness: replay and external writes"
date: "2026-12-05"
importance: A
editorialType: Engineering
topic: AI
summary: "Restate’s TypeScript harness records model and tool steps so a restarted agent can reuse results already in its journal. It can also wait for an approval without tying up a worker. The hard case is a write that succeeds in another service but loses its acknowledgement: an earlier attempt may still have effects, and the journal alone cannot tell you what committed. Restate’s own coding benchmark was close to Pi, not a clear win. The useful takeaway is to design tool receipts and stable operation IDs alongside replay."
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
