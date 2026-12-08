---
title: "Kubernetes previews stable scheduling for partitionable accelerators"
date: "2026-11-23"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "Kubernetes’ November release preview says support for partitionable devices is expected to graduate to stable in v1.38. The relevant idea is that a Dynamic Resource Allocation driver can describe whole devices and smaller configurations, while the scheduler avoids allocating combinations that cannot physically coexist. This helps explain what the scheduler actually promises. The article is a preview, not evidence that a specific managed Kubernetes provider or accelerator driver already implements it."
seoDescription: "Kubernetes’ November release preview says support for partitionable devices is expected to graduate to stable in v1.38."
evidence: "Archive reading · Upstream Kubernetes preview, not confirmation of release."
source:
  title: "Kubernetes Blog: Kubernetes v1.38 Sneak Peek"
  url: "https://kubernetes.io/blog/2026/11/23/kubernetes-v1-38-sneak-peek/"
---

## Engineering takeaway

List the legal shapes for one accelerator and make a test that intentionally requests overlapping whole and sliced claims. Verify both scheduling decisions and what the device driver exposes to each pod.
