---
title: "Coding agents can choose a paid dependency the ticket never approved"
date: "2026-12-06"
importance: B
editorialType: Research
topic: AI
summary: "A pull request can pass its tests while adding a paid cloud dependency that wasn't in the ticket. In a study of 180 vendor-neutral runs across two CLI agents, 20 outputs selected AWS storage. The authors say Copilot wrote 11 of those selections into the workspace. No resources were provisioned, so it isn't a measure of spend. I'd make new recurring dependencies visible in review separately from whether the code works."
seoDescription: "A controlled study found AWS storage code in 20 of 180 vendor-neutral coding-agent runs. No live resources were provisioned."
evidence: "Research preprint · Submitted 2 December; code-output trials, no live provisioning."
source:
  title: "From Vendor-Neutral Request to Paid Backend: Procurement Integrity at the Commitment Boundary of AI Coding Agents"
  url: "https://arxiv.org/abs/2612.02980"
---

## Make the dependency decision visible

For an infrastructure story, record what providers or recurring services are already approved. If the proposed change introduces one, make the PR surface it separately from test status. A local adapter, a new paid dependency and an explicitly approved dependency should not all look identical to the reviewer.
