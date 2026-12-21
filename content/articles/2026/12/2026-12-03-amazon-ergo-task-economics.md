---
title: "Amazon Ergo puts cost per accepted task in focus"
date: "2026-12-03"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "Amazon's open-weight Ergo is available on Bedrock, while the higher-throughput Turbo mode was announced separately in limited preview. To decide whether to route coding tasks to Ergo, I'd pick tasks with an automated acceptance check and count what it costs to get a change that passes. Include failed attempts and record review time separately. AWS's launch benchmarks are a starting point, not validation for your own workload."
seoDescription: "AWS made its open-weight Ergo model generally available on Bedrock and separated the higher-throughput Turbo mode into a limited preview."
evidence: "AWS launch write-up dated 1 December; throughput and benchmarks are vendor-reported."
source:
  title: "AWS re:Invent launch write-up by Matt Wood"
  url: "https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/"
support:
  - title: "Amazon Ergo model details"
    url: "https://aws.amazon.com/products/ergo/"
---

## Engineering takeaway

Pick a task with runnable acceptance checks. Compare models on successful jobs and the inference spend across all attempts, not just the successful reply. Record the latency distribution and human review time separately.
