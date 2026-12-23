---
title: "vLLM publishes session-level model routing recipes for agents"
date: "2026-12-23"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "The vLLM Semantic Router team has published nine routing recipes for different kinds of agents, with a choice of locally hosted models, hosted APIs or a mix of the two. The recipes distinguish parts of an agent session rather than treating every model call as a new independent request. A planning step, implementation step and quick follow-up can have different model budgets, while a tool loop can keep its model. This gives teams a concrete routing policy to evaluate, not proof that the suggested mix is always cheaper or better."
evidence: "21 December 2026 engineering announcement; upstream recipes and seven supported harness integrations."
source:
  title: "Xunzhuo Liu and vLLM Semantic Router Team: Routing recipes"
  url: "https://vllm.ai/blog/2026-12-21-vllm-sr-recipes"
support:
  - title: "Semantic Router recipe catalogue"
    url: "https://recipes.vllm-sr.ai/"
---

## A routing policy is more than model selection

The December 2 release introduced a more inspectable router. The new catalogue packages policies for concrete workflows. In the software engineering recipe, the choice of model can depend on the kind of turn and prior session state rather than a single classification of the initial prompt.

## Engineering reading

Try the same held-out coding tasks with a fixed model and a mixed-model policy. Count all calls, including retries, routing and context maintenance, and compare the cost per task that passes independent tests. Track whether switching models during a tool loop introduces failures.

If a task has sensitive context, the application must enforce allowed destinations itself. A recipe's classification of private requests should not replace data-handling controls.
