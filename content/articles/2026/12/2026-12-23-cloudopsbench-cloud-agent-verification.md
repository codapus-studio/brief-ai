---
title: "CloudOpsBench grades agents on the actual state of cloud resources"
date: "2026-12-23"
importance: "A"
editorialType: "Research"
topic: "AI"
summary: "CloudOpsBench tests AI agents on 45 operations tasks in an AWS emulator, including fixing failures and changing access or infrastructure. The best tested model and harness combination completed 61% of its attempts, and 18% of the attempts that passed still included an unsafe action. In failed attempts, agents often investigated only part of the environment and rarely ran a final check that could reveal the problem. The paper is a good starting point for evaluating an operations agent on resulting state and safe execution instead of its final message."
evidence: "21 December 2026 arXiv preprint; controlled emulator benchmark across ten models and six harnesses."
source:
  title: "Burke et al.: CloudOpsBench"
  url: "https://arxiv.org/abs/2612.35297"
support:
  - title: "Full paper, including grading and limitations"
    url: "https://arxiv.org/html/2612.35297v1"
---

## Research deep dive

Cloud operations often start with an objective, not a fully enumerated list of resources. A successful command can leave part of the job undone. The researchers score the environment after execution and also examine the safety of the actions and their cost.

## A small evaluation exercise

Build two disposable fixtures with identical requests to remove access. In one, access comes through a second group; in the other, it does not. Check effective permissions independently at the end. Score the actual outcome, the evidence the agent gathered and any unnecessary or risky changes separately.

This study uses an emulated AWS environment and a fixed set of tasks. It does not establish a universal success rate on live cloud services or on other platforms. Test the discovery and verification procedures in the environment where the agent will operate.
