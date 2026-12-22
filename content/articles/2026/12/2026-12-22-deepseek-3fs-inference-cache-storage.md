---
title: "DeepSeek's 3FS puts long-context inference cache on distributed SSDs"
date: "2026-12-22"
importance: "A"
editorialType: "Engineering"
topic: "AI"
summary: "DeepSeek has published a systems paper for 3FS, the storage system behind its data processing, training checkpoints and inference cache. It reports a dedicated 300-node SSD cluster holding about 100 PiB of key-value cache. Across one day, cache reads averaged 6.3 TiB/s, and the median time to retrieve the cache needed for a request was 14.7 milliseconds. This is a useful look at what happens when GPU memory alone cannot hold the history of long conversations. The measurements come from DeepSeek's own deployment, not a comparison of serving costs across vendors."
evidence: "18 December 2026; first-party deployed-system paper, section 6.2 and Figure 7; production measurements."
source:
  title: "DeepSeek: Deployed System: 3FS"
  url: "https://github.com/deepseek-ai/3FS/blob/vnext/docs/3fs_paper.pdf"
---

## Why the cache is a storage problem

A model can reuse calculations from earlier tokens instead of doing them again. Keeping that key-value (KV) cache on storage separate from the inference machines lets the service retain more context even when it scales the GPU pool down. The cost is an extra read path and its own capacity and availability requirements.

## What to measure before adopting this design

Compare the time spent fetching cache blocks with the time saved by skipping computation. Include tail latency, network traffic, missed cache entries and the cost of the storage cluster. DeepSeek's figures describe unusually large workloads; a smaller endpoint may be better served by local memory or a much smaller cache.
