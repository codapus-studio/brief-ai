---
title: "When a vLLM trace blamed the wrong bottleneck"
date: "2026-12-16"
importance: B
editorialType: Engineering
topic: AI
summary: "AMD engineers nearly rewrote vLLM’s all-reduce after a profiler made it look like the dominant prefill cost in an eight-way tensor-parallel run. A bandwidth estimate put data transfer at 0.16–0.26 ms, far below the 7.81 ms delay between ranks in the trace. The team traced the gap to host-side scheduling and incomplete graph capture, then found a different GPU bottleneck after fixing those issues. The result is a debugging method, not a universal breakdown of inference costs."
seoDescription: "AMD engineers nearly rewrote vLLM’s all-reduce after a profiler made it look like the dominant prefill cost in an eight-way tensor-parallel run."
evidence: "AMD compares trace observations with a transfer estimate in one vLLM deployment; the estimate is not a direct measurement of wire time."
source:
  title: "AMD Engineering on the vLLM blog"
  url: "https://vllm.ai/blog/2026-12-15-when-the-trace-blamed-all-reduce"
---

## What the source shows

Compare arrival times across ranks before tuning the collective. A profiler can charge synchronization wait to the operation that detects it. Here the host sometimes left GPUs idle for 130–160 ms; after fixing the host issue, the team identified the grouped mixture-of-experts matrix multiply as the next GPU bottleneck.

## What to check

Pick one collective in a trace. Estimate the transfer time from payload and plausible bandwidth, then look for rank skew and host launch gaps before changing the kernel.
