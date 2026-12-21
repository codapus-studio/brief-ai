---
title: "Dropbox tracks coding-agent spend through code review"
date: "2026-12-12"
importance: C
editorialType: Engineering
topic: AI
summary: "Dropbox’s Nova connects token spend from a coding run to what happens in review, including whether the change is accepted and how long review takes. A run can look cheap on its own and still leave a lot of work for reviewers. The useful number is cost per accepted change, with failed and abandoned runs counted too. Dropbox describes what it can measure, not how much money Nova saves."
seoDescription: "Dropbox links coding-agent token spend to accepted changes and review time, so lower model cost does not hide extra work for reviewers."
evidence: "First-hand engineering case study, published 9 December. No causal ROI result reported."
source:
  title: "How Nova connects AI token spend to engineering outcomes"
  url: "https://dropbox.tech/machine-learning/nova-helps-dropbox-connect-ai-token-spend-to-measurable-engineering-roi"
---

Model billing counts computational work, not useful work. Dropbox’s approach links each coding run to a result observable in the normal engineering workflow, which also makes failed or abandoned runs worth counting.

## What to measure

For a repeatable task type, record model cost, elapsed review time and acceptance separately. Compare similar changes, and report the fraction that never reach review. A low cost per run can coexist with a higher cost per accepted change.
