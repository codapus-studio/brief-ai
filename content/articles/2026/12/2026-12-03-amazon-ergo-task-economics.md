---
title: "Amazon Ergo puts cost per accepted task in focus"
date: "2026-12-03"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "AWS made its open-weight Ergo model generally available on Bedrock and separated the higher-throughput Turbo mode into a limited preview. The release gives platform teams another model to evaluate for coding workloads, but token speed and list prices do not tell you the cost of a correctly delivered change. Measure the full job, including retries and review, before changing routing. AWS’s own benchmark outcomes are not independent validation."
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
