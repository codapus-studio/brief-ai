---
title: "Use a database assertion as an agent training signal"
date: "2026-10-22"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "Microsoft and Hugging Face checked whether an agent left a database in the expected state instead of asking a model whether the job looked complete. They reused that check as a post-training reward and reported better task completion for the model they tested. The same idea works in a release test: inspect what actually changed. Don’t stop at the required row; check that records outside the task stayed untouched."
seoDescription: "Microsoft and Hugging Face used executable final database checks rather than a model’s completion claim to reward an agent."
evidence: "Archive reading · Joint engineering experiment; task-specific benchmark."
source:
  title: "Microsoft and Hugging Face: Turning database grading into RL rewards"
  url: "https://huggingface.co/blog/microsoft/thinkingbox-training"
---

## Engineering takeaway

Add assertions for both required writes and forbidden changes. Run against resettable fixtures so the final state is attributable to the current attempt.
