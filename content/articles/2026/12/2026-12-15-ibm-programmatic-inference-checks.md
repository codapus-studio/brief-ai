---
title: "IBM Research turns some inference requests into checkable programs"
date: "2026-12-15"
importance: B
editorialType: Research
topic: AI
summary: "IBM Research trained models to turn a request into an executable program rather than immediately returning an answer. The program can break the task into steps and check some constraints as it runs, making it easier to locate which requirement failed. The team reports gains on selected instruction-following benchmarks. Passing checks only proves the checks passed; it does not establish that the generated program captured every requirement or that its answer is grounded."
seoDescription: "IBM Research turns some inference requests into checkable programs. See the engineering implications and limits."
evidence: "First-party research write-up, 14 December; reported benchmark results are not production guarantees."
source:
  title: "IBM Research · Programmatic Inference"
  url: "https://huggingface.co/blog/ibm-research/programmatic-inference"
---

A request can mix a judgment call with requirements you could verify in ordinary code. A program can handle these differently: call the model for judgment, then use a check for a structural constraint. This still leaves a verification problem if the generator omits or weakens a requirement.

## Research deep dive

Separate the model-generated plan from application-owned constraints. Try a short example in which the plan passes its own check but misses a required citation. Independently validate the intended requirement and compare with ordinary structured output before adopting a more complex runtime.
