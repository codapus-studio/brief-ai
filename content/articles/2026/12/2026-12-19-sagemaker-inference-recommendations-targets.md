---
title: "SageMaker tests inference configurations against a numeric target"
date: "2026-12-19"
importance: B
editorialType: News
topic: "AI"
summary: "SageMaker AI can now test managed inference setups against numbers you give it for latency, throughput or cost. In AWS's example, one setup came in at about 7.4 seconds p90, below the 8.5-second limit, but handled only 16 of the 48 concurrent requests needed. Another carried all 48 at about 11.6 seconds p90. Neither passes both requirements, and a completed recommendation job is not a production guarantee."
seoDescription: "AWS benchmarks managed inference configurations against an explicit numeric target and shows when latency passes but load does not."
evidence: "AWS release announcement and accompanying first-party walkthrough dated 18 December; AWS documentation history lists the feature on 16 December."
source:
  title: "AWS Machine Learning Blog: Set numeric targets in inference recommendations"
  url: "https://aws.amazon.com/blogs/machine-learning/set-numeric-targets-in-amazon-sagemaker-ai-inference-recommendations/"
support:
  - title: "AWS: Numeric performance targets documentation"
    url: "https://docs.aws.amazon.com/sagemaker/latest/dg/generative-ai-inference-recommendations-numeric-targets.html"
---

## What the two results actually say

In the walkthrough, the target was p90 request latency of 8.5 seconds or less at 48 concurrent requests. One candidate carried 48 and registered roughly 11.6 seconds; another registered about 7.4 seconds at 16. Neither satisfies both conditions. A successful recommendation job is not the same thing as a passing deployment configuration.

## Engineering reading

Re-run a candidate under a representative distribution of input and output lengths, not just the requested concurrency. Compare latency and load together before ranking price. The service uses public on-demand pricing for cost estimates; your bill and capacity availability are separate checks.
