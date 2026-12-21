---
title: "Sashiko shows why a code-review benchmark needs a clean control set"
date: "2026-12-20"
importance: C
editorialType: Engineering
topic: "AI"
summary: "Google's Sashiko code reviewer found 75.8% of a selected set of Linux bugs that earlier human reviews had missed. That sounds useful, but the November write-up started with patches already known to contain bugs. It doesn't say how often the reviewer flags a clean change. If you're trying this in CI, add clean patches to the test and count how much incorrect feedback maintainers have to read."
seoDescription: "Read Sashiko’s retrospective Linux patch result alongside the missing measure: actionable false alerts on clean changes."
evidence: "Original Google Cloud engineering write-up dated 18 November; retrospective evaluation, selected as a learning read."
source:
  title: "Google Cloud: Lessons from building Sashiko"
  url: "https://cloud.google.com/blog/products/application-development/lessons-from-building-sashiko-an-agentic-code-review-system"
---

## Engineering reading: 18 November

Roman Gushchin and Eric Brewer describe an assistant intended to help maintainers assess changes. The headline benchmark uses known historical misses and the high thinking setting of Gemini 4 Carbon. That measures recovery of selected misses, not a head-to-head comparison of human and automated reviewers on the same incoming queue.

## What to try

Build a small set of previously fixed bugs and a separate set of clean changes. Record how many review comments identify the expected problem, how many clean changes attract an actionable-looking but incorrect comment, and how much maintainer time the comments consume. Report the two sets separately instead of compressing them into one score.
