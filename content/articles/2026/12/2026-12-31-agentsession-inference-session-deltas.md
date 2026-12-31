---
title: "AgentSession avoids sending the entire conversation on every model call"
date: "2026-12-31"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "AgentSession introduces a serving protocol that sends only new messages after a conversation has been established. It uses leases and token checks to recover if the client and server disagree about the conversation state. On one A100 running Qwen4-35B-A3B, a 38,000-token test reduced client request data from 121.7 KB to 1.69 KB and median time to first token from 390 to 253 milliseconds. A separate tool-calling workload saved network traffic without reducing total runtime, so the improvement depends on where a workload spends its time."
evidence: "30 December 2026 preprint by Di Hu, Yige Xue, Shan Yang and Xinwei Zheng; prototype gateway and serving benchmarks on a single A100 80 GB, plus limited harness tests."
source:
  title: "AgentSession: A Session Protocol for Low-Overhead LLM Agent Serving"
  url: "https://arxiv.org/abs/2612.48137"
support:
  - title: "Full paper: baseline comparisons and correctness gates"
    url: "https://arxiv.org/html/2612.48137v1"
  - title: "Inference benchmarking guide"
    url: "https://ai.codapus.studio/guides/benchmarking-llm-inference/"
---

## Reducing work outside the GPU

Many agent loops repeatedly send the entire transcript, even if the latest tool result adds only a few sentences. Prefix caching avoids recomputing much of it on the GPU, but the client, gateway and engine may still need to serialize, transmit and tokenize the old messages.

The proposed session lease associates a conversation with server-side state. Sending a delta only works if both sides agree on the prefix. The authors use canonical message encoding, token checks and a full-message recovery path for stale leases or history rewrites.

## What the tests show

In a 38,000-token case, the prototype reduces client wire bytes roughly 72-fold and time to first token by 35.1% compared with a direct full request. The first cold request remains expensive. On the first 20 BFCL multi-turn tasks, the median request size fell from 25,379 to 714 bytes. The two arms followed different trajectories, and total wall time was about 38 and 39 seconds; this is not an end-to-end speedup.

The default path passed 284 token and completion checks. An optional streaming optimization passed 282, with the differences traced to a near-tie between token choices; the authors keep that path opt-in.

## Design question

Once a model-facing cache becomes session state, decide who owns the authoritative history. Test expiration, reconnect, context compaction and a changed tool schema. A performance optimization should not silently change the tokens the engine receives, and cached model context must not become the durable record of external work.
