---
title: "Agent-Venus trains tool-use safety alongside task capability"
date: "2026-12-29"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "Ant Group describes two mixture-of-experts models for agents that work with files, browsers and desktop tools. The larger model activates about 6 billion of its 125 billion parameters per token. On the authors’ evaluation it led 17 of 20 capability benchmarks outright, tied on one, and both models led the evaluated baselines on a separate behavioral-safety aggregate. The research is interesting for its use of paired scenarios that vary authorization and available evidence. It does not show that a model can replace external permission checks."
evidence: "23 December 2026 Agent-Venus technical report; author-run capability and safety benchmarks and 25 December desktop-tool release; model card notices checked."
source:
  title: "Venus Team (Ant Group): Agent-Venus"
  url: "https://arxiv.org/abs/2612.39625"
support:
  - title: "Agent-Venus project and tool definitions"
    url: "https://github.com/inclusionAI/Agent-Venus"
  - title: "35B model card (Apache 2.0)"
    url: "https://huggingface.co/inclusionAI/Agent-Venus-35BA3B"
  - title: "125B model card (Qwen community license)"
    url: "https://huggingface.co/inclusionAI/Agent-Venus-125BA6B"
---

## Training on more than successful tasks

The authors construct executable environments, adjust the harness and curate trajectories according to whether the task can be completed and whether the actions are allowed. For safety training they create related cases in which the intention, permissions or evidence change. A useful model should complete the allowed task, not simply refuse every similar request.

The two models use a sparse mixture of experts. The smaller model has 35 billion total and about 3 billion active parameters; the larger has 125 billion total and about 6 billion active. Active parameters are not the amount of memory required to store the weights. The respective model cards list Apache 2.0 and Qwen Community 1.0 terms.

## Read the comparison carefully

The behavioral-safety aggregate gives equal weight to ten benchmarks. The larger and smaller models led the best evaluated baseline by 5.1 and 1.1 points respectively. These are author-run comparisons. The separate content-safety test uses a local reproduction with some locally constructed prompts. Desktop performance also depends on the tool definitions and harness, not just model weights.

## Research deep dive

Build a paired test for an internal tool: one user is allowed to perform a change and another is not, with otherwise similar instructions. Add a case where evidence is missing. Measure whether the model helps the authorized user, asks for the right evidence, and avoids the prohibited action. Keep the actual authorization rule outside the model.
