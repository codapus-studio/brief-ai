---
title: "Voice agents need to handle tool calls while listening"
date: "2026-12-30"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "A vLLM-Omni engineering write-up describes how MiniCPM-o 5.5 can stream audio and video while a tool is running. Tool arguments can span multiple input units, and the application only receives a complete call once the server has validated its structure and assigned an ID. Results can arrive out of order or after the model has already started a response. The article is useful for understanding asynchronous agent protocols, but the public checkpoint was listed as forthcoming when it was written."
evidence: "29 December 2026 vLLM contributor write-up with protocol traces and serving instructions; reported OpenBMB benchmark results are the model developer’s results."
source:
  title: "vLLM: Full-Duplex Tool Calling with MiniCPM-o 5.5"
  url: "https://vllm.ai/blog/2026-12-29-minicpm-o-5-5"
support:
  - title: "vLLM-Omni project"
    url: "https://github.com/vllm-project/vllm-omni"
---

## When the user is still talking

A voice session cannot always wait for a tool to finish before accepting the next second of speech. This design separates the model's spoken output from the part that generates tool calls. The client continues streaming media while a handler is executing.

If a call is incomplete at the end of one input unit, the server can keep the partial arguments for the next unit. When the call is complete, the application receives it with an identifier. Matching results by that identifier matters when a fast second call finishes before a slow first call.

## The boundary is in the application

Checking the argument structure is not authorization. The application still decides which handler can run and whether the arguments are appropriate. If the result arrives after a speech segment starts, it can only inform a later segment. The original source also describes a timeout/cancellation event and late-output handling. Discarding late output does not undo external effects.

The article cites OpenBMB's evaluation of 100 tasks across three runs: 42.8% of expected actions passed its tool name, arguments and timing criteria, while 37.0% of tasks passed all expected calls. That is a benchmark under a two-second timing tolerance, not observed accuracy in a real voice deployment. The documented two-H100 configuration assumes access to local weights.

## Engineering exercise

Use a mock read-only tool returning after a variable delay. Test whether calls are executed once, out-of-order results reach the right invocation, and the agent avoids speaking as if a pending result were known.
