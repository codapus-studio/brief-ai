---
title: "Coral uses formal verification to check the LLM serving control plane"
date: "2027-01-01"
importance: "A"
editorialType: "Engineering"
topic: "AI"
summary: "Coral is a research serving framework from the University of Washington’s SyFI Lab, implemented in Rust and verified with Verus. It checks that optimized GPU execution plans match a reference model and that concurrent requests do not read each other’s unrelated state. In six serving configurations on AMD MI210 and NVIDIA H100, the authors report throughput close to or above tuned vLLM 0.34.0, with some slower time-to-first-token results. The proof covers host orchestration under explicit contracts, not the numerical correctness of every GPU kernel or the availability of the service."
evidence: "30 December 2026 first-party research lab engineering report by Shihang Li and colleagues; formal host-side proof with trusted external components and authors’ hardware benchmarks, not independent production validation."
source:
  title: "Coral: The First End-to-End Verified Framework for LLM Serving"
  url: "https://syfi.cs.washington.edu/blog/2026-12-30-coral/"
support:
  - title: "Coral source code"
    url: "https://github.com/coral-sys/coral"
  - title: "Verus tutorial and reference"
    url: "https://verus-lang.github.io/verus/guide/"
---

## How the proof fits into a serving engine

Correct GPU arithmetic is not enough if the wrong request owns the buffer. Coral checks the runtime code which manages requests, schedules work and connects data to GPU operations.

At startup, a verified validator checks proposed transformations and execution plans against an unoptimized reference graph. At runtime, verified components manage memory ownership and request state. A scheduling heuristic does not need its own proof if it proposes actions through the checked boundary.

## The limits of the result

The software trusts the GPU kernels' declared contracts as well as drivers, hardware, the model reference and toolchain. The base guarantee is about the validity and provenance of emitted tokens, not bit-identical numerical outputs, timing side channels, starvation or every tenant-isolation policy.

Against tuned vLLM 0.34.0, the authors tested six model configurations at six concurrency levels. On MI210, the reported output throughput ratio was 1.07–1.64; H100 results included a DeepSeek-V2-Lite point at 0.98. For Qwen 3.6 at higher concurrency and Llama 3.1 at 32 users, some first-token latencies were worse.

## Engineering reading

Separate a system's invariant from the policy that chooses its next action. For example, a cache eviction policy may be experimental, but a checked component should reject eviction of a buffer still in use. The interesting idea is not choosing a prover first; it is identifying the smallest stable set of rules that every optimization must respect.
