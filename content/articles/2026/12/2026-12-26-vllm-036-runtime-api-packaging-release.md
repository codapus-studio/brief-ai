---
title: "vLLM 0.36.0 expands the serving API and runtime support"
date: "2026-12-26"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "The vLLM project released version 0.36.0 on 25 December. Beyond support for more models, it adds new attention and cache options, improvements to model startup and offloading, and further work on the Rust API frontend. Release CUDA images now lock runtime dependencies against CI requirements, while the AMD ROCm image moves to PyTorch 2.14. For a platform team, this is a reason to run a proper serving upgrade test rather than assuming that a working model will behave identically on the new image."
evidence: "25 December 2026 upstream release notes; the upgrade contains model- and hardware-specific changes, not independent workload benchmarks."
source:
  title: "vLLM maintainers: Release v0.36.0"
  url: "https://github.com/vllm-project/vllm/releases/tag/v0.36.0"
support:
  - title: "vLLM documentation"
    url: "https://docs.vllm.ai/"
---

## What is new

The release includes support for additional model and accelerator combinations, native FP8 attention-cache execution on Hopper, and changes to tiered cache handling. The Rust frontend adds Anthropic message endpoints and associated rendering and forwarding paths. The project also reports changes related to transferring cache state between prefill and decode instances.

## What to verify before upgrading

The existing service is more than the model name. Pin both the old and new container images, record the accelerator and driver compatibility, and verify tool-call serialization and streaming responses against the same client. Exercise startup, a long prompt, cache recovery, and a request that fails or is cancelled. Collect latency percentiles and correctness rather than relying on one advertised kernel speedup.

The release lists examples of improved performance for particular kernels and configurations; they should not be treated as an overall speedup for every model or hardware type.
