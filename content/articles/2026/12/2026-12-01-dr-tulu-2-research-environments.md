---
title: "Ai2 gives deep-research agents a controlled web to learn on"
date: "2026-12-01"
published: "2026-12-03"
importance: A
editorialType: Research
topic: AI
summary: "Ai2 released a four-billion-parameter research agent and tools for setting up a local search environment. You can decide which documents the agent gets, write questions for those documents and run the same tests again without the web changing in between. This is useful for finding out whether a failed answer came from search or from the model's reading of the source. It doesn't tell you how well the agent will handle unfamiliar sources on the live web."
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
