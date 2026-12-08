---
title: "Evaluate agents in an unfinished workspace"
date: "2026-11-10"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "ARE-bench evaluates an agent at a specific point in an ongoing project, with past decisions and unfinished files still relevant. The study finds that checking only whether the final deliverable looks right can hide failures to respect that context. This is an argument for testing on realistic workspaces and keeping a separate score for context adherence. The tasks come from research work, so the reported scores are not software delivery forecasts."
seoDescription: "ARE-bench evaluates an agent at a specific point in an ongoing project, with past decisions and unfinished files still relevant."
evidence: "Archive reading · Research preprint covering 75 tasks grounded in research sessions and workspaces."
source:
  title: "ARE-bench preprint"
  url: "https://arxiv.org/abs/2611.14364"
---

## Engineering takeaway

Seed a test checkout with an obsolete design and a current decision record. Ask the agent to make the next change, then assert that it used the right files, preserved a prior constraint and changed only the intended artefact.
