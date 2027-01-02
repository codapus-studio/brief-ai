---
title: "Netflix reduces media ML turnaround from nine hours to one"
date: "2027-01-02"
importance: "A"
editorialType: "Engineering"
topic: "AI"
summary: "Netflix rebuilt the platform that runs machine learning over incoming films and episodes. The old artwork pipeline took a median of 9 hours and 10 minutes, but only 3 hours and 35 minutes were spent computing. The new platform groups GPU stages, checks for reusable results before allocating accelerators, and overlaps processing with asset delivery. With the models unchanged, the team reports a median turnaround of about one hour and a 95th percentile of 1 hour and 18 minutes. This is a production case study about workflow efficiency, not a ninefold improvement in model inference."
evidence: "28 December 2026 Netflix TechBlog, Dewang Sultania, Harry Singh, Victor Chiapaikeo, Obi-Ike Nwoke and Benjamin Klein; publication timestamp verified in the publisher's RSS feed. The comparison uses 45–60-minute episodes over the same period."
source:
  title: "From Nine Hours to One: Rethinking How Netflix Runs Machine Learning on its Catalog"
  url: "https://netflixtechblog.com/from-nine-hours-to-one-rethinking-how-netflix-runs-machine-learning-on-its-catalog-3c697eeed4e4"
support:
  - title: "Ray Data: distributed data processing"
    url: "https://docs.ray.io/en/latest/data/data.html"
---

## Start with the whole workflow

The team measures time from receipt of the media asset until downstream users receive the result. The old median included about 5 hours and 35 minutes outside computation. Separate jobs for each model, repeated work and scheduling overhead were important contributors. On the rebuilt CPD Suite, the reported p95 went from nearly 25 hours to 78 minutes. The team compared the original models on both platforms before making a separate model-pipeline rewrite.

## How the platform changes the job

Cache lookups run before acquiring a GPU. Reuse keys account for asset and algorithm revisions, including the weights and prompts, so a change can invalidate the correct results. Ray processing inside GPU actors streams frames rather than accumulating all intermediate data. Pending requests can be combined when a larger request covers a smaller one; running jobs are not simply killed.

Asynchronous requests produce a terminal result that distinguishes success, failure and cancellation. The authors describe this as an API contract; the article is not an independent proof of exactly-once operations. Correlation IDs and isolated environments per pull request also make it possible to test changes without deploying every experiment to production.

## Engineering reading

For an ML workflow, create a trace that distinguishes waiting for a worker, preprocessing, accelerator execution, redundant computation and delivering the result. Measure the end-to-end distribution, especially p95, rather than only accelerator throughput. Validate cache invalidation with a changed model revision and a cancelled run before relying on reuse.
