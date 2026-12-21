---
title: "Separate the agent runtime from the model-serving layer"
date: "2026-11-10"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "Google Cloud’s walkthrough puts model tuning, inference and agent execution into one Kubernetes example without making them the same service. That makes it easier to decide which part should scale or fail independently. If agents are backing up, check whether they are waiting on a tool before you add model replicas. The sample manifests illustrate the architecture, not a stack every cluster needs."
seoDescription: "Google Cloud shows how to organise model adaptation, inference serving and agent execution on Kubernetes."
evidence: "Archive reading · Vendor architecture walkthrough with sample manifests."
source:
  title: "Google Cloud: The open AI-native stack on Kubernetes"
  url: "https://cloud.google.com/blog/topics/developers-practitioners/the-open-ai-native-stack-on-kubernetes-from-open-models-to-distributed-inference-and-agents"
---

## Engineering takeaway

Draw three ownership boundaries: tuning jobs, inference endpoints and agent execution. Name a separate failure and saturation signal for each. That exercise helps explain why an agent backlog is not automatically a model-serving capacity problem.
