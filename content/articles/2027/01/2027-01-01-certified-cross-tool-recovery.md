---
title: "Recovering partial tool calls when the original endpoint disappears"
date: "2027-01-01"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "A Microsoft researcher proposes a way to verify recovery plans when a timed-out batch partially completed and the original tool is no longer available. Instead of assuming its retry key is valid everywhere, the planner reasons about effects that may already exist and which alternative tools can safely complete them. It certified all 103 solvable families among 120 constructed cases with constrained read budgets and reported no duplicate effects. The guarantee depends on trustworthy service contracts and on stopping previous writers before recovery."
evidence: "30 December 2026 preprint by Jiapeng Li; formal analysis, deterministic synthetic task families, native Git case study and contract-conditional reference runtime. No independent production verification."
source:
  title: "What Must an Agent Know Before Switching Tools? Certified Recovery after Partial Batch Execution"
  url: "https://arxiv.org/abs/2612.47799"
support:
  - title: "Full paper, Section 5 runtime and Sections 6–7 evaluation and limitations"
    url: "https://arxiv.org/html/2612.47799v1"
---

## A retry key is not a universal receipt

Suppose a batch is meant to create four records, but the response is lost after two were written. If the original endpoint is unavailable, another tool might expose different idempotency behaviour. Blindly sending all four operations to the new tool could create duplicates.

The proposed Atos-K0 planner considers all possible completed-effect sets consistent with observations. It distinguishes operations which always append from operations that atomically guard an effect across recovery histories. It can select further reads or certify a valid plan without reconstructing the exact original history.

## Evidence and boundaries

The factorial experiment has 288 cells, 228 solvable under the supplied contracts. In that grid, simpler read-per-item baselines also solved all solvable cases. With constrained reads and overlapping fallback operations, exact synthesis solved 103/120 families, versus 93/120 for a guard-aware early-stop baseline. The advantage was more specific than general retry performance.

The certificate is conditional: the adapter must give accurate state, effect definitions and deduplication semantics. The paper's stress tests demonstrate duplicate writes when those assumptions are silently violated. An old writer that might still commit prevents safe recovery; large search problems can also return unknown.

## Engineering reading

Record an operation's stable identity, effects and authoritative completion boundary separately from the agent's transcript. Then test a lost acknowledgement with an unavailable endpoint. If you cannot prove the old attempt has stopped or the alternative is atomically deduplicated, the correct decision may be to wait rather than retry.
