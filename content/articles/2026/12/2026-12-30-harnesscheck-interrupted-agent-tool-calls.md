---
title: "A stopped agent call does not necessarily mean the work stopped"
date: "2026-12-30"
importance: "A"
editorialType: "Research"
topic: "AI"
summary: "A study of interruption handling in 15 coding-agent harnesses found that 144 of 226 tested scenarios failed to report the available execution evidence accurately. Some harnesses forgot calls that had already started; others reported cancellation or failure without knowing whether the work had finished. In a separate controlled experiment across five harnesses, preserving call information and reporting unknown outcomes reduced repeated actions from 203 of 315 runs to 11 of 314. The paper also shows why a remote job needs its own status mechanism. A better message alone cannot guarantee that retrying an external write is safe."
evidence: "29 December 2026 arXiv preprint by Shuyang Xie, Shuxiao Xie, Dezhi Ran, Wei Yang and Tao Xie; model-free interruption tests and controlled recovery experiments, not measured production incident rates."
source:
  title: "What coding-agent harnesses report after interrupted tool calls"
  url: "https://arxiv.org/abs/2612.46686"
support:
  - title: "Full study: recovery experiments and remote status"
    url: "https://arxiv.org/html/2612.46686v1"
  - title: "MCP specification: cancellation"
    url: "https://modelcontextprotocol.io/specification/2025-11-25/basic/utilities/cancellation"
---

## Research deep dive: what a restart really means

When an agent sends a deployment request and its process crashes, the deployment may still finish. The next agent session needs to know that the request was started, even if the original response was never received. Treating the missing response as a failed deployment can trigger the same operation again.

The HarnessCheck testbed distinguishes actual external state from the evidence that a harness possesses and the information it tells the model. The census covers 16 versions of 15 harnesses. Every tested version diverged from that reporting principle at least once.

## What changes helped

In the follow-up experiment, the researchers tested 21 interruption conditions with five model families. They patched four harnesses and rewrote the retained tool-call messages in a fifth closed-source harness. The repeat rate dropped from about 64% to 3.5%. There were still erroneous repeats, and some missing parallel results remained unfixed.

A separate remote-call experiment is especially useful. When the original request might still be running, honest reporting without server status produced 21 repeats in 29 runs. Adding accessible operation status to the honest message produced zero repeats in each of two 15-run variants. This is a small controlled result, not a general exactly-once guarantee.

## What to test in an agent platform

Record the operation before sending it. Test a crash after the downstream service accepts the request but before the receipt is durably saved. Check whether a restored session distinguishes a confirmed result, an in-flight request and an unknown outcome. If the receiver cannot safely deduplicate a write or confirm its final state, another model call cannot resolve that uncertainty by itself.
