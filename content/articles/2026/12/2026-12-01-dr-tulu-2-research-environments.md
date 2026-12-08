---
title: "Ai2 gives deep-research agents a controlled web to learn on"
date: "2026-12-01"
published: "2026-12-03"
importance: A
editorialType: Research
topic: AI
summary: "Ai2 released a four-billion-parameter research agent alongside tooling for creating local search environments, questions, and grading criteria. The interesting part is the environment: developers can choose which documents an agent sees and rerun the same task without the live web changing underneath it. That makes debugging more repeatable, but a good result in a simulated environment does not establish that the agent will handle unfamiliar live sources equally well."
seoDescription: "Ai2 released a four-billion-parameter research agent alongside tooling for creating local search environments, questions, and grading criteria."
evidence: "Open research release · Author-reported results"
source:
  title: "Ai2’s research release"
  url: "https://allenai.org/blog/dr-tulu2"
support:
  - title: "DR Tulu 2 and DR-Anything code"
    url: "https://github.com/allenai/dr-tulu2"
---

## Try it on an engineering corpus

Use a small collection of runbooks and incident reports. Hold back an entire service from training and give the evaluation independently authored questions. Score whether the answer found the necessary source and whether its citations support the conclusion, rather than grading prose alone.
