---
title: "What Dataflow batch pause and resume preserves"
date: "2026-12-11"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "Google’s 10 December recap explains an existing option for resuming eligible Dataflow batch jobs from saved progress. A repeated work-item failure can pause a job that opted in, but quota errors and resource stockouts don’t trigger the same behaviour. Saving progress can spare you from rebuilding finished work when preparing data or running offline inference. It doesn’t prove that a downstream API or database received a write exactly once."
seoDescription: "Dataflow batch jobs can preserve checkpointed progress across some failures, while external writes need their own retry safeguards."
evidence: "Google Cloud engineering recap and documented batch job behaviour"
source:
  title: "Google Cloud: Dataflow in 2026"
  url: "https://cloud.google.com/blog/products/data-analytics/dataflow-in-2026-new-ai-streaming-compute-and-lakehouse-tools"
support:
  - title: "Google Cloud: Pause a Dataflow job"
    url: "https://docs.cloud.google.com/dataflow/docs/guides/pause-job"
---

## What the checkpoint buys you

The option must be set at launch and the temporary directory kept intact while paused. Google distinguishes worker-item retries from failures such as lack of capacity. Workers are removed when the pause is complete; retained shuffle state can still incur charges.

## A recovery test worth running

Use an isolated small batch with an idempotent output key. Simulate an interruption immediately after a test sink accepts one item, then check for duplicates or omissions after resume. Treat retained pipeline progress and correctness of a downstream write as separate claims.
