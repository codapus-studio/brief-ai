---
title: "Use a database assertion as an agent training signal"
date: "2026-10-22"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "Microsoft and Hugging Face used executable final database checks rather than a model’s completion claim to reward an agent. The experiment then used that signal in post-training outside the benchmark itself and reported improved task completion for the tested model. For platform teams, the primitive is familiar: verify a state transition, not the log message announcing it. A correct final row is evidence for one invariant, not proof that all side effects or policies were handled correctly."
seoDescription: "Microsoft and Hugging Face used executable final database checks rather than a model’s completion claim to reward an agent."
evidence: "Archive reading · Joint engineering experiment; task-specific benchmark."
source:
  title: "Microsoft and Hugging Face: Turning database grading into RL rewards"
  url: "https://huggingface.co/blog/microsoft/thinkingbox-training"
---

## Engineering takeaway

Add assertions for both required writes and forbidden changes. Run against resettable fixtures so the final state is attributable to the current attempt.
