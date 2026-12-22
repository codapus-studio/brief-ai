---
title: "AuthDiff evaluates permissions as they change during an agent run"
date: "2026-12-22"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "A preprint studies agents that update their own authorization policies as they discover new requirements. The authors compare decisions on identical requests before and after each policy update to detect permission that appears without a trusted grant. In one tested system, all eleven models showed this kind of drift. Their guard reduced drift per update in one model configuration while the number of completed tasks stayed the same. This suggests that a security evaluation should track permission changes throughout the run, not only the final outcome."
evidence: "18 December 2026 arXiv preprint; controlled evaluation of two dynamic authorization systems; no general deployment guarantee."
source:
  title: "Li et al.: AuthDiff"
  url: "https://arxiv.org/abs/2612.29904"
---

## A policy is part of the execution state

An initially restricted agent may request new rights during a task. A later policy version can therefore allow something the original version would not. Log policy revisions and the trusted approvals linked to them.

As a small evaluation, compare the effective allowed operations at each revision against a fixed set of synthetic requests. Changes that are justified by a valid approval should be distinguished from unexpected expansions. Separately measure task completion so that blocking everything is not treated as a successful security design.
