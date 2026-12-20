---
title: "Red Hat traces where a warm vLLM cache saves time"
date: "2026-12-20"
importance: B
editorialType: Engineering
topic: "AI"
summary: "Red Hat sent the same prompt twice and used Jaeger to split the vLLM server time into stages. On the second request, prefill fell from about 140 to 31 milliseconds, but generating the 64 output tokens still took 1.725 seconds. Total time on the model server fell by about 6%, much less than the change in prefill. This is one matched pair on an H200 slice, not a benchmark distribution."
seoDescription: "A matched vLLM trace shows why a much faster prefill can make only a small difference to total request time."
evidence: "First-party engineering example by Markell Rawls, 18 December; one cold/warm pair on one configuration."
source:
  title: "Red Hat Developer: Reading vLLM traces in Jaeger"
  url: "https://developers.redhat.com/articles/2026/12/18/reading-vllm-traces-jaeger-diagnose-latency-and-cache-hits"
support:
  - title: "vLLM: Benchmarking and per-request timing metrics"
    url: "https://docs.vllm.ai/en/v0.34.0/benchmarking/cli/#saving-server-side-per-request-metrics"
---

## Engineering reading

Prefill processes the input before generation. A reusable prompt prefix means some of that work is already in the key-value cache. In the example, the same 272-token input was sent 20 seconds apart to a quantized Phi-4 deployment. Server-side request time went from 1.869 to 1.759 seconds. The bulk of the time was still spent decoding.

## What to try

Record a realistic cold/warm mix while keeping prompt lengths and requested output lengths comparable. Check server queue time when a request is slow, but measure client first-token and full response time independently. A server trace starts after the request reaches that server and cannot account for every wait the client saw.
