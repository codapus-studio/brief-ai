---
title: "Faster inference exposes the time a coding agent spends outside the model"
date: "2027-01-01"
importance: "A"
editorialType: "Research"
topic: "AI"
summary: "A Baidu study looks at why visual-feedback coding agents can take many minutes even when the model generates more than 1,500 tokens per second. In a controlled task, a warm harness that reused the development environment finished in 9.88 minutes, compared with 23.84 minutes for a bare harness on a patched server. A separate server optimization reduced average first-token latency per call, but local tooling then dominated the remaining time. The runs follow different model trajectories, so this is not a fixed-work speedup. It illustrates why an inference benchmark alone cannot predict agent completion time."
evidence: "31 December 2026 preprint by Xiyang Chen and colleagues at Baidu; 21 longitudinal sessions, nine-run speed-tier matrix and separate server experiments on a visual-feedback coding workload. Limited task range and stochastic trajectories."
source:
  title: "Fast Tokens, Slow Agents: Diagnosing and Eliminating Harness Bottlenecks in Visual-Feedback Coding Agents"
  url: "https://arxiv.org/abs/2612.50341"
support:
  - title: "Full paper and Tables 3 and 5"
    url: "https://arxiv.org/html/2612.50341v1"
  - title: "Inference benchmarking guide"
    url: "https://ai.codapus.studio/guides/benchmarking-llm-inference/"
---

## Follow the whole request

A coding agent must run tools, compile, inspect its output and decide what to do next. Even if model decoding becomes very fast, the agent can still be waiting for a browser or a build.

The researchers compare a harness that keeps its development server warm with alternatives that repeatedly rebuild or inspect the application. In Table 3, the warm configuration generated about 1,566 tokens/s during model decoding but completed the visual task at an effective rate of about 617 tokens/s. The bare post-patch run generated about 1,608 tokens/s, but its effective rate was only 212.

## Where the bottleneck moved

In a separate pre-/post-fix comparison of the legacy harness, the authors report proxy time to first token falling from 2,762 to 939 ms per call. Repeated screenshots had been disrupting prefix reuse and adding preprocessing work. The patched legacy run spent roughly 77% of elapsed time in local tools.

The experiments use different call counts and token volumes, and the warm comparison also crosses a server patch boundary. All nine speed-tier matrix runs passed the selected acceptance checks, but this is not evidence that every workload will enjoy that ratio.

## What to measure

Build a trace that separates model queueing, prefill, decoding, tool duration, environment initialization and retries. Compare full tasks that pass the same acceptance tests, not just tokens per second. A faster model may make the tool layer the next investment priority.
