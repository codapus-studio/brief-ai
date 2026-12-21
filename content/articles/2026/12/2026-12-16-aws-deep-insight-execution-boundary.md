---
title: "AWS separates agent orchestration from generated-code execution"
date: "2026-12-16"
importance: B
editorialType: Engineering
topic: AI
summary: "AWS's Deep Insight uses AgentCore Runtime to coordinate the agent and a separate Fargate worker to run the code it generates. The worker runs an image with pinned dependencies, so you can reproduce the environment instead of guessing what changed. The useful design question is which runtime owns credentials, state and output. AWS shows one execution, not a reliability comparison."
seoDescription: "In a new Deep Insight write-up, AWS engineers describe running the agent and its generated analysis code in different environments."
evidence: "First-hand reference-implementation write-up, with architecture and one observed execution."
source:
  title: "AWS Machine Learning Blog: Deep Insight harness engineering"
  url: "https://aws.amazon.com/blogs/machine-learning/harness-engineering-in-practice-moving-deep-insight-from-development-to-production/"
---

## What the source shows

The split makes the execution environment separately configurable. The useful question is not whether two services exist, but what each environment can read, write and call. Pinning the image also gives the operators a concrete artifact to reproduce when a job behaves differently.

## What to check

For an AKS equivalent, sketch a separate execution worker and enumerate its identity, allowed network destinations and output store. Decide what should still be available after an execution worker disappears.
