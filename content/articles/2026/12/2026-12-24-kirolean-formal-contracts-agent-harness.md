---
title: "KiroLean checks agent harness contracts with proofs and reproduced failures"
date: "2026-12-24"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "Researchers from AWS AI Labs and NVIDIA describe using Lean to model critical parts of the open-source KiroCrew agent harness. They check ownership of delegated tasks, session isolation, cancellation and tool permissions, then replay problematic event sequences against the implementation. Two investigations led to merged fixes. The important distinction is that a proof covers the modeled state machine under its assumptions, not automatically the production code. Differential checks and actual failure reproductions help connect those two pieces of evidence."
evidence: "21 December 2026 preprint; scoped Lean models, differential tests, reproduced defects and reported merged repairs; artifact packaging pending."
source:
  title: "Kharkov et al.: KiroLean"
  url: "https://arxiv.org/abs/2612.33911"
support:
  - title: "Full paper and implementation correspondence"
    url: "https://arxiv.org/html/2612.33911v1"
  - title: "Theorem Proving in Lean 4"
    url: "https://lean-lang.org/theorem_proving_in_lean4/"
---

## Research reading

One model addresses task claims. Every new claim increments a generation number, and later writes must refer to the current generation. The proof excludes writes by stale owners under modeled atomic-store assumptions. The authors also report agreement in 20,333 SQLite calls over 4,500 generated sequences.

Another investigation found cancellation cases where a job could remain enabled. The team reproduced three of six modeled counterexamples. A failed proof attempt is not in itself proof of a bug; replay provides stronger implementation evidence.

## A small experiment

Take a durable worker with three states: queued, running and cancelled. State the invariant that cancelling a queued job prevents a later dispatch, unless there is explicit re-enablement. Model the transitions, check the contract and replay suspicious sequences against the real worker, including a restart.

This does not establish exactly-once external side effects. Keep the assumptions and implementation tests alongside the proof so a reader can see precisely what has been verified.
