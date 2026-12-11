---
title: "What Dataflow batch pause and resume preserves"
date: "2026-12-11"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "Google Cloud's 10 December engineering recap highlights a way to resume eligible Dataflow batch jobs from retained progress. The documentation says a repeated work-item failure can pause an opted-in job, but quota errors and resource stockouts do not trigger the same behaviour. That distinction matters for model-data preparation and offline inference: retaining pipeline state helps avoid rebuilding completed work, but it does not prove a separate API or sink received a write exactly once. This is an existing capability, not a new release on 10 December."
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
