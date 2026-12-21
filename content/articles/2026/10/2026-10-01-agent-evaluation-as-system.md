---
title: "An agent benchmark should test the whole configuration"
date: "2026-10-01"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "If you change an agent’s tools or give it more time, you may get a different score without changing the model. Wiedmann and colleagues varied parts of the setup across four scientific tasks and showed why it helps to run the same case more than once. Keep the model, instructions, tools and time limit with the score so someone else can reproduce the comparison. Four tasks are not enough to tell us how many repeats every benchmark needs."
seoDescription: "Wiedmann and colleagues treat an agent as a combination of a model, instructions, tools and time limits."
evidence: "Archive reading · Research preprint; first submitted 1 October and revised in December."
source:
  title: "Agents Are Systems, Not Models"
  url: "https://arxiv.org/abs/2610.01618v1"
---

## Engineering takeaway

Build a small matrix that varies only the information packet and verification tool. Repeat each cell, report the spread, and keep the model and task inputs fixed. That makes a configuration improvement easier to distinguish from run-to-run noise.
