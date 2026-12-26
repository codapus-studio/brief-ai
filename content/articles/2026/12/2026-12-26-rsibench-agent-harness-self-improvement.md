---
title: "Can agents improve their own harnesses without overfitting?"
date: "2026-12-26"
importance: "A"
editorialType: "Research"
topic: "AI"
summary: "RSIBench tests whether agents can improve the code, prompts and other resources around a language model while leaving the model itself unchanged. After five rounds of revisions, Claude Opus 5 improved its average score on held-out tasks by 8.33 percentage points. GPT-5.5 gained only 0.55 points overall and regressed substantially on science tasks. The experiment keeps the evaluation rules outside the agent’s editable harness. It is an interesting way to test automated harness development, but the reported scores come from single searches per model and domain, not repeated proof that the approach reliably improves agents."
evidence: "24 December 2026 arXiv preprint; 100 selected tasks, 50 for revision and 50 held out, seven models with fixed weights; overall scores aggregate four separately evolved domain harnesses."
source:
  title: "Zhang et al.: RSIBench: Can AI Agents Improve Their Own Harnesses?"
  url: "https://arxiv.org/abs/2612.41450"
support:
  - title: "Full paper and evaluation protocol"
    url: "https://arxiv.org/html/2612.41450v1"
---

## Improving the harness rather than the model

The harness decides how the model uses tools, manages its context and checks its work. Zhang and colleagues let each model revise 18 designated parts of the Pi agent harness. Each round collects task traces, proposes a revision and tests it. A candidate must satisfy an external acceptance gate before becoming the next harness. The evaluators, sandbox permissions and task budgets are not editable by the agent.

## What the experiment found

The benchmark uses 100 tasks across terminal work, environment learning, software engineering and science, split equally between revision and held-out evaluation. All seven models had positive overall point estimates after five rounds. However, the overall score combines separate harness searches for the four domains. Opus 5 moved from 36.42 to 44.75, while GPT-5.5 gained 0.55 points overall but lost 8.33 points in science. Only 32 of 140 proposed revisions passed the training gate. In two longer terminal searches, no further revisions were accepted after round four.

## Research deep dive

Treat the harness as versioned software. Freeze a set of evaluation tasks, keep the verifier and tool permissions outside its editable surface, and compare the old and new versions on unseen tasks and multiple independent runs. Record the cost of the search as well as that of using the finished harness. The paper does not isolate whether evolving the proposer itself is better than a fixed proposer, or establish that a single evolved harness transfers across all domains.
