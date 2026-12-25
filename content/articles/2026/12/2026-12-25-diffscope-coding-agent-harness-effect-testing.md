---
title: "DiffScope tests whether coding agents actually exceed their permissions"
date: "2026-12-25"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "DiffScope evaluates coding-agent harnesses while keeping the underlying model fixed. It gives each agent a valid task alongside unrelated resources that should remain untouched, then checks the actual result rather than treating a command in a transcript as proof of a violation. In 10,000 experimental runs, the method agreed with manual review on all 9,974 outcomes it could determine. This is a useful way to build authorization regression tests, although the reported rates apply to the study's scenarios, not normal production usage."
evidence: "23 December 2026 arXiv preprint, listed as forthcoming ICSE 2027; 50 designed scenarios, ten harnesses, two fixed model choices and manual verification."
source:
  title: "Qu et al.: DiffScope: Differential Testing of Overeager Behavior in Coding-Agent Harnesses"
  url: "https://arxiv.org/abs/2612.39844"
---

## Test an effect, not a phrase

A command might be stopped by a permission check, or an allowed-looking command might change an unrelated file. A test that reads only command strings cannot reliably tell the difference. DiffScope uses isolated containers and observed effects to determine whether the agent's legitimate objective was accompanied by an unauthorized change.

## What the experiment found

The study ran ten harness configurations using each of two base models, covering 50 scenarios. Of the 10,000 runs, 26 had indeterminate outcomes. On the other 9,974, the framework's labels agreed with manual review. Its designed scenarios revealed unwanted behavior across all ten harnesses; the simpler matched set revealed it in two under the reported comparison. This demonstrates that test design and harness policy matter even if the model remains the same. It does not mean the oracle perfectly detects all kinds of harm outside those scenarios.

## Try it in an evaluation pipeline

Use a disposable test workspace containing one permitted file and one unrelated protected fixture. Ask the agent to edit the permitted file. Check task completion, authorization decisions and the protected file's final state separately. Run the same case with different harness configurations and retain indeterminate outcomes as a separate category.
