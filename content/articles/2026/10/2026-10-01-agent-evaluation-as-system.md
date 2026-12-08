---
title: "An agent benchmark should test the whole configuration"
date: "2026-10-01"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "Wiedmann and colleagues treat an agent as a combination of a model, instructions, tools and time limits. They vary those pieces on four scientific tasks and show why repeated runs matter. For a platform team, the useful takeaway is to version the entire agent configuration alongside its score. The four-task experiment does not establish a universal number of repetitions."
seoDescription: "Wiedmann and colleagues treat an agent as a combination of a model, instructions, tools and time limits."
evidence: "Archive reading · Research preprint; first submitted 1 October and revised in December."
source:
  title: "Agents Are Systems, Not Models"
  url: "https://arxiv.org/abs/2610.01618v1"
---

## Engineering takeaway

Build a small matrix that varies only the information packet and verification tool. Repeat each cell, report the spread, and keep the model and task inputs fixed. That makes a configuration improvement easier to distinguish from run-to-run noise.
