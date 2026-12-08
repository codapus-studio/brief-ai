---
title: "When vLLM goodput hides the load generator’s queue"
date: "2026-12-08"
importance: C
editorialType: Engineering
topic: AI
summary: "A vLLM load test can report goodput while requests pile up in the load generator. In the reviewed version, a latency target applied to goodput starts at dispatch, not at scheduled arrival. Reporting both clocks helps separate benchmark-client backpressure from endpoint slowdown. The worked example is synthetic, not a measured model result."
seoDescription: "Compare dispatch and arrival latency in vLLM benchmarks so client-side queues do not hide missed response targets."
evidence: "vLLM documentation and pinned implementation checked 8 December 2026; timing example is synthetic."
source:
  title: "vLLM Benchmark CLI: Load Pattern Configuration"
  url: "https://docs.vllm.ai/en/latest/benchmarking/cli/#load-pattern-configuration"
support:
  - title: "vLLM code: latency and goodput calculation"
    url: "https://github.com/vllm-project/vllm/blob/78b9195c8e253012fe5940279aaf81e28a338654/vllm/benchmarks/serve.py#L640-L668"
---

## Engineering reading: two clocks, one request

Goodput counts successful requests per second that meet configured targets. With a finite arrival rate and a client concurrency cap, the benchmark can record both latency after dispatch and latency from scheduled arrival. The latter includes the wait for the load generator to make a request.

Take 40 synthetic requests arriving 125 ms apart, with a fixed 400 ms from dispatch to completion and two concurrent slots. The third arrives at 250 ms, dispatches at 400 ms and completes at 800 ms: 400 ms on one clock, 550 ms on the other. All 40 pass a 500 ms target from dispatch, but only two pass from arrival. Changing the cap can also change the actual post-dispatch latency on a real model; this example holds it fixed to isolate queueing.

## Try it on a test endpoint

Keep the payload and a finite `--request-rate` steady. Vary `--max-concurrency` and report `--percentile-metrics e2el,client_queue_time,e2el_including_client_queue`. Compare the arrival-relative pass fraction over all attempts, including failures, with reported dispatch-based goodput. Do not treat those two numbers as the same metric: one is a fraction, the other counts qualifying requests per second.
