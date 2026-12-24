---
title: "Production Engineering Benchmark tests whether changes survive deployment and restart"
date: "2026-12-24"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "The Production Engineering Benchmark gives AI agents 41 tasks involving running systems and incomplete engineering tickets. They must investigate missing information, deploy through the normal release process and leave the system in a correct state after subsequent events. The authors report that the best tested model fully solved 31% of runs. A large share of runs marked done by agents scored below 0.5 after replay. This is a useful way to evaluate an agent beyond whether a command or test initially succeeded."
evidence: "22 December 2026 arXiv preprint with controlled live-system task environments, replay and separate harm measures; ten tasks released publicly."
source:
  title: "Dubey et al.: Production Engineering Benchmark"
  url: "https://arxiv.org/abs/2612.37838"
support:
  - title: "Full paper and scoring design"
    url: "https://arxiv.org/html/2612.37838v1"
---

## What changes in the benchmark

A task can look successful until a service restarts or scheduled work runs. PEB evaluates the state after those events and separately records damaging side effects. It tests infrastructure, data, product, machine learning and SRE work. In the shared-verifier tasks, 76% of runs the agent declared done scored below 0.5 after replay.

## An evaluation design worth borrowing

Create a disposable deployment with a known configuration mismatch. Have the agent use the repository and release pipeline rather than editing runtime state directly. After the run, recreate the workload and check the expected state. Add a case where an incomplete request should lead to a safe deferral.

Record three outcomes independently: the correctness of the result, the harm caused by the run, and whether the agent's final report matches reality. The reported results are for the benchmark's environments and tasks, not an estimate of success on all production systems.
