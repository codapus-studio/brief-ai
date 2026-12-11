---
title: "Cooperation Bench measures whether agents ask, wait and notify"
date: "2026-12-11"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "Cooperation Bench grades agents on work that depends on colleagues, not just on successful tool calls. The simulated property-management setting includes 75 tasks; the top evaluated model cleared 38.7% in all three attempts, a stricter standard than passing once. Not asking the person with needed information was the most common of three failure categories in 69 tasks. This is a useful evaluation design for approval and handoff workflows, not a measured failure rate for real offices."
seoDescription: "Cooperation Bench tests whether workplace agents request missing information, wait for decisions and notify others, with three runs per task."
evidence: "Preprint and controlled benchmark in a simulated company"
source:
  title: "Dumitru and colleagues: Cooperation Bench"
  url: "https://arxiv.org/abs/2612.15271"
support:
  - title: "Full paper: protocol and results"
    url: "https://arxiv.org/html/2612.15271v1"
---

## Research deep dive: grade the handoff

A task can fail when an agent finishes the requested change but never gets the decision it needed, or neglects to tell someone affected. The researchers score the final state and rubric criteria, and separately report the stricter rate requiring three successful attempts on the same task.

## Try it in an evaluation

In a fake infrastructure review, put the decisive fact with one service owner and approval with another. Score correct evidence request, waiting before the simulated write, final state and notification separately. Run different reply delays against the same case. The paper's tasks come from one simulated organization; treat its numerical results as specific to that environment.
