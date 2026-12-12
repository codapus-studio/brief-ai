---
title: "Dropbox tracks coding-agent spend through code review"
date: "2026-12-12"
importance: C
editorialType: Engineering
topic: AI
summary: "Dropbox’s Nova platform ties token use on a coding job to what happened in review, including whether the change was accepted and how long review took. That makes it possible to spot cheap agent runs that shift work onto reviewers. The team describes what it can measure, not a controlled estimate of savings."
seoDescription: "Dropbox links coding-agent token spend to accepted changes and review time, so lower model cost does not hide extra work for reviewers."
evidence: "First-hand engineering case study, published 9 December. No causal ROI result reported."
source:
  title: "How Nova connects AI token spend to engineering outcomes"
  url: "https://dropbox.tech/machine-learning/nova-helps-dropbox-connect-ai-token-spend-to-measurable-engineering-roi"
---

Model billing counts computational work, not useful work. Dropbox’s approach links each coding run to a result observable in the normal engineering workflow, which also makes failed or abandoned runs worth counting.

## What to measure

For a repeatable task type, record model cost, elapsed review time and acceptance separately. Compare similar changes, and report the fraction that never reach review. A low cost per run can coexist with a higher cost per accepted change.
