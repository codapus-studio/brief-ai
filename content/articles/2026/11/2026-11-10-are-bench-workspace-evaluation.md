---
title: "Evaluate agents in an unfinished workspace"
date: "2026-11-10"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "ARE-bench starts an agent partway through actual research work, where earlier decisions and unfinished files still matter. The study covers 75 tasks and shows why a final deliverable that looks right can hide mistakes about the context. Give the agent both an old design and the current decision, then check which it follows as well as what it produces. The preprint’s scores are not forecasts for software delivery teams."
seoDescription: "ARE-bench evaluates an agent at a specific point in an ongoing project, with past decisions and unfinished files still relevant."
evidence: "Archive reading · Research preprint covering 75 tasks grounded in research sessions and workspaces."
source:
  title: "ARE-bench preprint"
  url: "https://arxiv.org/abs/2611.14364"
---

## Engineering takeaway

Seed a test checkout with an obsolete design and a current decision record. Ask the agent to make the next change, then assert that it used the right files, preserved a prior constraint and changed only the intended artefact.
