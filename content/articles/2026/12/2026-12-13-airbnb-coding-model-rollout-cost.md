---
title: "Airbnb measures coding-model costs again after rollout"
date: "2026-12-13"
importance: B
editorialType: Engineering
topic: AI
summary: "Airbnb evaluates coding models on 241 tasks drawn from its engineers’ work, grouped into 14 benchmark suites. One model cost about the same per benchmark task as its predecessor, yet cost about 2.4 times as much per merged pull request and nine times as much per person in the group that mainly used it. Those measurements have different denominators. The rollout figures are from one internal comparison and do not show that switching models alone caused the increase."
seoDescription: "Airbnb measures coding-model costs again after rollout. AI Brief explains the engineering implications and limits."
evidence: "Dated engineering reading, 2 December; one reported rollout comparison, not a causal estimate."
source:
  title: "Airbnb Tech · How Airbnb evaluates coding models"
  url: "https://airbnb.tech/ai-ml/how-airbnb-evaluates-coding-models/"
---

A fixed benchmark is useful when comparing models on identical work, but it does not measure how people change their usage after they get a new tool. Airbnb’s example shows why cost per task and cost per engineer need to be tracked independently.

## Engineering reading

For a pilot, keep a fixed offline task set and separately measure cohort spend, completed work and usage frequency. Break down the results by task category before deciding whether a single default model makes sense. A rise in spend is not necessarily a failure if the team is doing more valuable work; it does require evidence of that benefit.
