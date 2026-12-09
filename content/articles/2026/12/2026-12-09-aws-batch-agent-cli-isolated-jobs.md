---
title: "AWS shows how to run an existing agent CLI as isolated batch jobs"
date: "2026-12-09"
importance: C
editorialType: Engineering
topic: AI
summary: "An AWS engineer shows how to package an existing agent CLI in a container and run one Fargate job per work item through AWS Batch. Each job can produce its own result in object storage, giving teams a way to control parallelism without redesigning the agent. The guide is a reference implementation, not evidence that shared resources or write operations are safe to retry by default."
seoDescription: "An AWS Batch engineering guide shows how to isolate agent CLI jobs and gives a starting point for testing retries and output handling."
evidence: "First-hand AWS implementation guide, 7 December 2026."
source:
  title: "AWS: Scale your existing agent CLI with AWS Batch and Amazon Bedrock"
  url: "https://aws.amazon.com/blogs/machine-learning/scale-your-existing-agent-cli-with-aws-batch-and-amazon-bedrock/"
---

## Engineering reading: make each work item observable

Start with read-only jobs and give each logical work item its own input ID and result location. Measure success, timeout and missing output independently. Once a retry is enabled, ask what happens when the first worker wrote the result but stopped before reporting success.

A local exercise needs only two containers and a test artifact store: stop one worker after it writes a result, replay the same item, and check that the consumer sees one committed result. Container isolation is not the same as deduplication at the result store.
